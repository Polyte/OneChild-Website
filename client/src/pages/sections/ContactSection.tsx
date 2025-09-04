import React from "react";
import { Button } from "@/components/ui/button";

export const ContactSection = (): JSX.Element => {
  return (
    <section className="w-full bg-transparent relative">
      <div className="flex flex-col items-start justify-center min-h-[1739px] px-[163px] py-[1007px]">
        <h2 className="font-headline-text font-[number:var(--headline-text-font-weight)] text-off-white text-[length:var(--headline-text-font-size)] tracking-[var(--headline-text-letter-spacing)] leading-[var(--headline-text-line-height)] [font-style:var(--headline-text-font-style)] mb-[350px]">
          You can get involved?
        </h2>

        <Button
          className="w-[230px] h-[75px] bg-white hover:bg-gray-100 text-black font-copy-text-02 font-[number:var(--copy-text-02-font-weight)] text-[length:var(--copy-text-02-font-size)] tracking-[var(--copy-text-02-letter-spacing)] leading-[var(--copy-text-02-line-height)] [font-style:var(--copy-text-02-font-style)] rounded-none"
          size="lg"
        >
          See how
        </Button>
      </div>
    </section>
  );
};
