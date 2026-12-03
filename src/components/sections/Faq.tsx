import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { usePrefs } from "@/prefs";
import { ui, faqs } from "@/content";
import { go } from "@/lib/scroll";
import { Wrap } from "@/components/common/Section";

export function Faq() {
  const { lang } = usePrefs();

  return (
    <Wrap id="faq">
      <div className="grid items-start gap-10 md:grid-cols-12 md:gap-12">
        {/* Left Sticky Column: Pointer Heading + Subtitle + CTA Button */}
        <div className="md:sticky md:top-24 md:col-span-5">
          <div className="flex items-center gap-3">
            <span
              className="text-2xl leading-none text-foreground select-none md:text-3xl"
              aria-hidden="true"
            >
              ☞
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.035em] text-foreground md:text-[2.75rem]">
              {ui.faq[lang]}
            </h2>
          </div>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {ui.faqSub[lang]}
          </p>

          <Button
            variant="outline"
            className="mt-6 h-11 rounded-xl border-border/80 bg-card px-5 text-sm font-semibold text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-muted"
            onClick={() => go("contact")}
          >
            {ui.cta[lang]}
          </Button>
        </div>

        {/* Right Column: Separate Rounded Card Accordion Rows with Plus Badge */}
        <div className="md:col-span-7">
          <Accordion type="single" collapsible className="space-y-3.5">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`q${i}`}
                className="overflow-hidden rounded-[20px] border border-border/70 bg-card px-6 shadow-[0_2px_10px_rgba(0,0,0,0.025)] transition-colors data-[state=open]:border-brand/40"
              >
                <AccordionTrigger className="py-5 text-left text-[15px] font-medium tracking-[-0.015em] text-foreground hover:no-underline [&[data-state=open]>span]:rotate-45 [&>svg]:hidden sm:text-base">
                  <span>{f.q[lang]}</span>
                  <span className="ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted/80 text-foreground transition-transform duration-200">
                    <Plus className="h-4 w-4" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 pr-10 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {f.a[lang]}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Wrap>
  );
}