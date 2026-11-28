"use client";

import { useMemo, useState } from "react";
import Translator, { type TranslatorDirection } from "./Translator";
import Inspector from "./Inspector";
import { decodeText } from "@/lib/translate";
import type { VariantId } from "@/lib/wingdings-maps";

/** Owns the translator's live state so the tool and the inspector stay in sync. */
export default function TranslatorSection() {
  const [text, setText] = useState("Hello World!");
  const [variant, setVariant] = useState<VariantId>("wingdings1");
  const [direction, setDirection] = useState<TranslatorDirection>("encode");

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
