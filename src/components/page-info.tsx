import type { ReactNode } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { LearnMore } from "@/components/learn-more";

/** Explanatory text below a tool. It is part of the prerendered HTML, so keep it date-free. */
export function InfoSection({
  title,
  guides = [],
  children,
}: {
  title: string;
  /** Slugs of guides to link to below the text. */
  guides?: readonly string[];
  children: ReactNode;
}) {
  return (
    <section className="max-w-3xl space-y-3 text-sm leading-relaxed text-foreground/85">
      <h2 className="font-display text-2xl leading-tight text-foreground">{title}</h2>
      {children}
      {guides.length > 0 && (
        <ul>
          {guides.map((slug) => (
            <li key={slug}>
              <LearnMore slug={slug} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/**
 * Renders its children only in the browser. Use it for anything that depends on today's date or on
 * saved data: the prerendered HTML is built once per deploy and cannot know either. The placeholder
 * reserves space so the page does not jump when the content appears.
 */
export function LiveContent({
  placeholderClass,
  children,
}: {
  placeholderClass: string;
  children: ReactNode;
}) {
  return (
    <ClientOnly fallback={<div aria-hidden="true" className={placeholderClass} />}>
      {children}
    </ClientOnly>
  );
}
