"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/content";

interface FaqAccordionProps {
  items: FaqItem[];
  className?: string;
}

export function FaqAccordion({ items, className }: FaqAccordionProps) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className={cn("flex flex-col gap-3", className)}
    >
      {items.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          className="overflow-hidden rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] transition-colors data-[state=open]:border-[#D9C4AA] shadow-warm-sm"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#542A18] transition-colors hover:bg-[#FFF0D8]/35 sm:px-6 sm:py-4.5 sm:text-base cursor-pointer">
              <span>{item.question}</span>
              <ChevronDown
                className="size-4 shrink-0 text-[#87451F] transition-transform duration-200 group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden text-sm leading-relaxed text-[#78695F] data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down sm:text-[0.95rem]">
            <div className="border-t border-[#E9DED1]/70 px-5 pb-5 pt-3.5 sm:px-6">
              {item.answer}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
