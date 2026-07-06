import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQList({ ques, ans }) {
  return (
    <Accordion
      type="single"
      collapsible
      className="flex flex-col justify-center items-center"
    >
      {ques.map((question, index) => (
        <AccordionItem
          key={index}
          value={`item-${index}`}
          className="w-[80%] py-4 border-secondary"
        >
          <AccordionTrigger className="sm:text-md text-primary font-semibold">
            {question}
          </AccordionTrigger>

          <AccordionContent className="text-secondary font-secondary">
            {ans[index]}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}