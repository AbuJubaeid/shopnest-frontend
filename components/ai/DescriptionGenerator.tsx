"use client";

import { useState } from "react";
import { Sparkles, Wand2, Check } from "lucide-react";
import { useGenerateDescription } from "@/hooks/useAI";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface DescriptionGeneratorProps {
  productName: string;
  category: string;
  onApply: (description: string) => void;
}

export function DescriptionGenerator({ productName, category, onApply }: DescriptionGeneratorProps) {
  const [featuresInput, setFeaturesInput] = useState("");
  const generate = useGenerateDescription();
  const [applied, setApplied] = useState(false);

  function handleGenerate() {
    setApplied(false);
    generate.mutate({
      productName: productName || "this product",
      category: category || "General",
      features: featuresInput
        .split(",")
        .map((f) => f.trim())
        .filter(Boolean),
    });
  }

  return (
    <div className="rounded-lg border border-accent/30 bg-accent/5 p-4">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles size={16} className="text-accent" />
        <h3 className="font-display text-sm font-semibold">AI Description Generator</h3>
      </div>
      <Input
        placeholder="Key features, comma separated (e.g. lightweight, waterproof, 10h battery)"
        value={featuresInput}
        onChange={(e) => setFeaturesInput(e.target.value)}
      />
      <Button
        type="button"
        size="sm"
        variant="outline"
        className="mt-2"
        onClick={handleGenerate}
        isLoading={generate.isPending}
      >
        <Wand2 size={14} /> Generate
      </Button>

      {generate.data && (
        <div className="mt-3 space-y-2 text-sm">
          <div className="rounded-md bg-surface p-3">
            <p className="text-xs font-semibold text-foreground-muted">SEO Description</p>
            <p>{generate.data.seoDescription}</p>
          </div>
          <div className="rounded-md bg-surface p-3">
            <p className="text-xs font-semibold text-foreground-muted">Marketing Copy</p>
            <p>{generate.data.marketingCopy}</p>
          </div>
          <div className="rounded-md bg-surface p-3">
            <p className="text-xs font-semibold text-foreground-muted">Short Summary</p>
            <p>{generate.data.shortSummary}</p>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              onApply(generate.data!.marketingCopy);
              setApplied(true);
            }}
          >
            {applied ? <Check size={14} /> : <Wand2 size={14} />}
            {applied ? "Applied to description" : "Use marketing copy as description"}
          </Button>
        </div>
      )}
    </div>
  );
}
