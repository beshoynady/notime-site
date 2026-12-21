"use client";

/**
 * Questions and answers as a disclosure list (prototype `.qa`): each question is a real button
 * inside a heading, with `aria-expanded` and `aria-controls`, so Tab, Enter and Space work as
 * they do on any button. A closed answer is `inert`, so it is neither read nor reached. Several
 * can be open at once; the first starts open, as on the boards. Contact and the specialty pages use it.
 */
import "./faq-list.css";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqList({ items, className }: { items: FaqItem[]; className?: string }) {
  const baseId = useId();
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));

  /** Opens a closed answer, or closes an open one. */
  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(index)) next.add(index);
      return next;
    });

  return (
    <div className={cn("faq", className)}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const answerId = `${baseId}-${i}`;
        return (
          <div key={i} className="faq-item" data-open={isOpen || undefined}>
            <h3 className="faq-q">
              <button type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => toggle(i)}>
                {item.question}
                <span className="faq-plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={answerId} className="faq-a" inert={!isOpen}>
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
