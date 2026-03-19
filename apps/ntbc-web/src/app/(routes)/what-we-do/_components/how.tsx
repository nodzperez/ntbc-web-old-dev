import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";
import React from "react";

export const How = ({
  content,
}: {
  content: {
    title: string;
    text: string;
    items: string[];
    button: {text: string; href: string};
  };
}) => {
  return (
    <div
      className={cn(
        "relative bg-primary",
        "before:pointer-events-none before:z-0 before:bg-[url('/images/footer/whitelines.svg')] md:before:bg-contain before:bg-cover before:bg-no-repeat before:bg-center before:absolute before:w-full before:h-full before:inset-0 before:opacity-30"
      )}
    >
      <div className="relative container mx-auto px-[30px]">
        <div
          className={cn(
            "flex flex-col items-start gap-y-[9px]",
            "px-[20px] py-[72px]",
            "md:p-[100px]"
          )}
        >
          <h3
            className={cn(
              "font-sans font-black text-[#f5f0e6] uppercase",
              "text-[25px] leading-[30px] tracking-[3%]",
              "md:text-[40px] md:leading-[50px] md:tracking-[3%] md:max-w-2/3"
            )}
          >
            {content.title}
          </h3>
          <div
            className={cn(
              "flex flex-col font-sans font-light text-[#f5f0e6]",
              "",
              "md:max-w-2/3 md:gap-y-4"
            )}
          >
            <p>{content.text}</p>
            <ul className="mx-6 list-outside list-disc">
              {content.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <Button
            variant="default"
            className="rounded-none font-sans font-black text-[20px] leading-[25px] text-primary border-px border-primary uppercase"
          >
            {content.button.text}
          </Button>
        </div>
      </div>
    </div>
  );
};
