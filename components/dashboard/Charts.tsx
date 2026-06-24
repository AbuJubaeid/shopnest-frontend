"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import type { SalesPoint, StatusBreakdown, TopCategory, Category } from "@/types";
import { formatCurrency } from "@/lib/utils";

const PIE_COLORS = ["#F2A33D", "#1E8E5A", "#161A2E", "#C83A3A", "#C98A1C", "#5B5F78"];

export function SalesLineChart({ data }: { data: SalesPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--surface-border)" />
        <XAxis dataKey="_id" tick={{ fontSize: 12 }} stroke="var(--foreground-muted)" />
        <YAxis tick={{ fontSize: 12 }} stroke="var(--foreground-muted)" />
        <Tooltip
          formatter={(value, name) => [
            name === "revenue" ? formatCurrency(Number(value)) : value,
            name === "revenue" ? "Revenue" : "Orders",
          ]}
          contentStyle={{ borderRadius: 8, border: "1px solid var(--surface-border)" }}
        />
        <Line type="monotone" dataKey="revenue" stroke="#F2A33D" strokeWidth={2.5} dot={false} />
        <Line type="monotone" dataKey="orders" stroke="#1E8E5A" strokeWidth={2.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function OrderStatusPieChart({ data }: { data: StatusBreakdown[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} dataKey="count" nameKey="_id" innerRadius={55} outerRadius={90} paddingAngle={2}>
          {data.map((entry, i) => (
            <Cell key={entry._id} fill={PIE_COLORS[i % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid var(--surface-border)" }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function TopCategoriesBarChart({
  data,
  categories,
}: {
  data: TopCategory[];
  categories: Category[];
}) {
  const chartData = data.map((d) => ({
    name: categories.find((c) => c._id === d._id)?.name ?? "Unknown",
    unitsSold: d.unitsSold,
  }));
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--surface-border)" />
        <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="var(--foreground-muted)" />
        <YAxis tick={{ fontSize: 12 }} stroke="var(--foreground-muted)" />
        <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid var(--surface-border)" }} />
        <Bar dataKey="unitsSold" fill="#F2A33D" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
