"use client";

import { useMemo, useState } from "react";
import Translator, { type TranslatorDirection } from "./Translator";
import Inspector from "./Inspector";
import { decodeText } from "@/lib/translate";
import type { VariantId } from "@/lib/wingdings-maps";

/** Translator + inspector bound to one font variant (for dedicated converter pages). */
export default function VariantTool({ defaultVariant, defaultDirection = "encode" }: { defaultVariant: VariantId; defaultDirection?: TranslatorDirection }) {
  const [text, setText] = useState("Hello World!");
  const [variant, setVariant] = useState<VariantId>(defaultVariant);
  const [direction, setDirection] = useState<TranslatorDirection>(defaultDirection);

  // In decode mode the meaningful text to inspect is the decoded English,
  // not the pasted symbols.
  const inspectorText = useMemo(
    () => (direction === "decode" ? decodeText(text, variant).output : text),
    [direction, text, variant],
  );

  return (
    <div className="space-y-10">
      <Translator
        text={text}
        setText={setText}
        variant={variant}
        setVariant={setVariant}
        onDirectionChange={setDirection}
      />
      <Inspector text={inspectorText} variant={variant} />
    </div>
  );
}
