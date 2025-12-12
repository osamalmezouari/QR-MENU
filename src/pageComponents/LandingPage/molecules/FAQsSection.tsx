"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion";
import { ScrollAnimate } from "~/components/ScrollAnimate/ScrollAnimate";

const faqs = [
  {
    question: "How does FeastQR save me money?",
    answer:
      "With FeastQR, you never need to reprint menus again. Every time you change a price, add a dish, or update your offerings, your digital menu updates instantly — at no extra cost. Print once (just your QR code), and you're done forever.",
  },
  {
    question: "What languages does FeastQR support?",
    answer:
      "FeastQR supports 15+ languages including Arabic, English, French, Spanish, German, Italian, Portuguese, Chinese, and more. Your customers simply tap to switch languages — perfect for tourist areas and international guests.",
  },
  {
    question: "How fast can I update my menu?",
    answer:
      "Instantly. Change a price, mark an item as sold out, or add a new dish — it takes just seconds. As soon as you save, every customer scanning your QR code sees the updated menu immediately.",
  },
  {
    question: "Do my customers need to download an app?",
    answer:
      "No. Customers simply scan your QR code with their phone's camera, and your menu opens directly in their browser. No downloads, no sign-ups — just an instant, smooth experience.",
  },
  {
    question: "Is there a free plan I can start with?",
    answer:
      "Yes! Our free Starter plan lets you create a basic menu with up to 10 items and one QR code. It's the perfect way to try FeastQR before upgrading to unlock more features.",
  },
  {
    question: "Can I add photos to my menu items?",
    answer:
      "Absolutely. Upload photos for any menu item to make your dishes look irresistible. High-quality images help customers decide faster and can increase orders.",
  },
];

export function FAQsSection() {
  return (
    <section id="faqs" className="relative bg-[#FFF8F3] py-24 lg:py-32">
      <div className="container px-4">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <ScrollAnimate variant="fade-up">
            <span className="mb-4 text-sm font-medium uppercase tracking-widest text-[#FF811A]">
              Got Questions?
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="font-fraunces mb-6 max-w-3xl text-4xl text-[#1C1C1C] md:text-5xl">
              Frequently Asked{" "}
              <span className="text-[#FF811A]">Questions</span>
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="max-w-2xl text-lg text-[#696969]">
              Everything you need to know about FeastQR and digital menus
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
