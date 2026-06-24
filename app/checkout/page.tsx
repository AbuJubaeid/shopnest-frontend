"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Tag, CreditCard, Banknote, Wallet, Loader2 } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useCheckout } from "@/hooks/useOrders";
import { useValidateCoupon } from "@/hooks/useCoupon";
import { useAuthStore } from "@/store/auth.store";
import { toast } from "@/store/toast.store";
import { getErrorMessage } from "@/lib/axiosClient";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { formatCurrency, cn } from "@/lib/utils";
import type { Coupon } from "@/types";

const addressSchema = z.object({
  fullName: z.string().min(2, "Required"),
  street: z.string().min(2, "Required"),
  city: z.string().min(1, "Required"),
  state: z.string().min(1, "Required"),
  zip: z.string().min(1, "Required"),
  country: z.string().min(1, "Required"),
  phone: z.string().min(5, "Required"),
});
type AddressForm = z.infer<typeof addressSchema>;

const PAYMENT_METHODS = [
  { value: "card", label: "Credit / Debit Card", icon: CreditCard },
  { value: "cod", label: "Cash on Delivery", icon: Banknote },
  { value: "paypal", label: "PayPal", icon: Wallet },
] as const;

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { data: cart } = useCart();
  const checkout = useCheckout();
  const validateCoupon = useValidateCoupon();
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cod" | "paypal">("card");
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: user?.name ?? "",
      street: user?.address?.street ?? "",
      city: user?.address?.city ?? "",
      state: user?.address?.state ?? "",
      zip: user?.address?.zip ?? "",
      country: user?.address?.country ?? "",
      phone: user?.phone ?? "",
    },
  });

  const subtotal =
    cart?.reduce((sum, item) => sum + (item.product.discountPrice ?? item.product.price) * item.quantity, 0) ?? 0;

  const discount = appliedCoupon
    ? appliedCoupon.type === "percentage"
      ? Math.min(
          (subtotal * appliedCoupon.value) / 100,
          appliedCoupon.maxDiscount ?? Infinity
        )
      : appliedCoupon.value
    : 0;

  const shippingFee = subtotal > 0 && subtotal - discount < 40 ? 5.99 : 0;
  const tax = Math.max(0, (subtotal - discount) * 0.05);
  const total = Math.max(0, subtotal - discount) + shippingFee + tax;

  async function applyCoupon() {
    if (!couponCode) return;
    try {
      const coupon = await validateCoupon.mutateAsync(couponCode.trim().toUpperCase());
      if (subtotal < coupon.minPurchase) {
        toast.error(`This coupon requires a minimum purchase of ${formatCurrency(coupon.minPurchase)}`);
        return;
      }
      setAppliedCoupon(coupon);
      toast.success(`Coupon "${coupon.code}" applied`);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  async function onSubmit(values: AddressForm) {
    if (!cart || cart.length === 0) return;
    try {
      const order = await checkout.mutateAsync({
        items: cart.map((item) => ({ product: item.product._id, quantity: item.quantity })),
        shippingAddress: values,
        paymentMethod,
        couponCode: appliedCoupon?.code,
      });
      router.push(`/checkout/success/${order.orderNumber}`);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  if (!cart || cart.length === 0) {
    return (
      <div className="container-shop py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-foreground-muted">Add some products before checking out.</p>
      </div>
    );
  }

  return (
    <div className="container-shop py-10">
      <h1 className="mb-7 font-display text-2xl font-bold md:text-3xl">Checkout</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <div className="rounded-lg border border-surface-border bg-surface p-5">
            <h2 className="mb-4 font-display font-semibold">Shipping Address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Full name" error={errors.fullName?.message} {...register("fullName")} />
              <Input label="Phone" error={errors.phone?.message} {...register("phone")} />
              <Input
                label="Street address"
                className="sm:col-span-2"
                error={errors.street?.message}
                {...register("street")}
              />
              <Input label="City" error={errors.city?.message} {...register("city")} />
              <Input label="State / Province" error={errors.state?.message} {...register("state")} />
              <Input label="ZIP / Postal code" error={errors.zip?.message} {...register("zip")} />
              <Input label="Country" error={errors.country?.message} {...register("country")} />
            </div>
          </div>

          <div className="rounded-lg border border-surface-border bg-surface p-5">
            <h2 className="mb-4 font-display font-semibold">Payment Method</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {PAYMENT_METHODS.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setPaymentMethod(value)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-md border p-4 text-sm font-medium transition-colors",
                    paymentMethod === value
                      ? "border-accent bg-accent/10 text-ink"
                      : "border-surface-border text-foreground-muted hover:bg-background-tint"
                  )}
                >
                  <Icon size={20} />
                  {label}
                </button>
              ))}
            </div>
            {paymentMethod === "card" && (
              <p className="mt-3 text-xs text-foreground-muted">
                This is a demo checkout — no real payment is processed. Any card details would be
                accepted.
              </p>
            )}
          </div>
        </div>

        <div className="h-fit space-y-4 rounded-lg border border-surface-border bg-surface p-5">
          <h2 className="font-display font-semibold">Order Summary</h2>
          <div className="max-h-56 space-y-2 overflow-y-auto">
            {cart.map((item) => (
              <div key={item.product._id} className="flex justify-between gap-2 text-sm">
                <span className="line-clamp-1 text-foreground-muted">
                  {item.product.name} × {item.quantity}
                </span>
                <span className="price-tag shrink-0">
                  {formatCurrency((item.product.discountPrice ?? item.product.price) * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              disabled={!!appliedCoupon}
            />
            <Button
              type="button"
              variant="outline"
              onClick={applyCoupon}
              isLoading={validateCoupon.isPending}
              disabled={!!appliedCoupon}
            >
              <Tag size={15} />
            </Button>
          </div>

          <div className="space-y-1.5 border-t border-surface-border pt-3 text-sm">
            <div className="flex justify-between">
              <span className="text-foreground-muted">Subtotal</span>
              <span className="price-tag">{formatCurrency(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald">
                <span>Discount</span>
                <span className="price-tag">-{formatCurrency(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-foreground-muted">Shipping</span>
              <span className="price-tag">{shippingFee === 0 ? "Free" : formatCurrency(shippingFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-foreground-muted">Tax</span>
              <span className="price-tag">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between border-t border-surface-border pt-2 text-base font-semibold">
              <span>Total</span>
              <span className="price-tag">{formatCurrency(total)}</span>
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg" isLoading={checkout.isPending}>
            {checkout.isPending ? <Loader2 className="animate-spin" size={16} /> : null}
            Place Order
          </Button>
        </div>
      </form>
    </div>
  );
}
