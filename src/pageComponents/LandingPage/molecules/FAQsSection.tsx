"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion";
import { ScrollAnimate } from "~/components/ScrollAnimate/ScrollAnimate";
import { useTranslation } from "react-i18next";

export function FAQsSection() {
  const { t } = useTranslation();
  
  const faqs = [
    {
      question: t("landingPage.faqs.q1.question"),
      answer: t("landingPage.faqs.q1.answer"),
    },
    {
      question: t("landingPage.faqs.q2.question"),
      answer: t("landingPage.faqs.q2.answer"),
    },
    {
      question: t("landingPage.faqs.q3.question"),
      answer: t("landingPage.faqs.q3.answer"),
    },
    {
      question: t("landingPage.faqs.q4.question"),
      answer: t("landingPage.faqs.q4.answer"),
    },
    {
      question: t("landingPage.faqs.q5.question"),
      answer: t("landingPage.faqs.q5.answer"),
    },
    {
      question: t("landingPage.faqs.q6.question"),
      answer: t("landingPage.faqs.q6.answer"),
    },
  ];

  return (
    <section id="faqs" className="relative bg-[#FFF8F3] py-24 lg:py-32">
      <div className="container px-4">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <ScrollAnimate variant="fade-up">
            <span className="mb-4 text-sm font-medium uppercase tracking-widest text-[#FF811A]">
              {t("landingPage.faqs.tagline")}
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="font-fraunces mb-6 max-w-3xl text-4xl text-[#1C1C1C] md:text-5xl">
              {t("landingPage.faqs.title")}{" "}
              <span className="text-[#FF811A]">{t("landingPage.faqs.titleHighlight")}</span>
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="max-w-2xl text-lg text-[#696969]">
              {t("landingPage.faqs.subtitle")}
            </p>
          </ScrollAnimate>
        </div>

        {/* FAQ Accordion */}
        <ScrollAnimate variant="fade-up" delay={300}>
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="rounded-xl border border-gray-200 bg-white px-6 shadow-sm transition-all duration-300 data-[state=open]:border-[#FF811A]/30 data-[state=open]:shadow-md"
                >
                  <AccordionTrigger className="py-5 text-left text-lg font-medium text-[#1C1C1C] hover:text-[#FF811A] hover:no-underline [&[data-state=open]]:text-[#FF811A]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[#696969] leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
}
