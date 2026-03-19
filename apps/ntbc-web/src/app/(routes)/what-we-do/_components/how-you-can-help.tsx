import {Button} from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {cn} from "@/lib/utils";
import Link from "next/link";
import React from "react";

export const Help = ({
  content,
}: {
  content: {
    title: string;
    cards: {
      title: string;
      description: string;
      image: {
        alt: string;
        src: string;
      };
      link: {
        text: string;
        href?: string;
      };
    }[];
  };
}) => {
  return (
    <div
      className={cn(
        "relative bg-secondary",
        "before:pointer-events-none before:z-0 before:bg-[url('/images/footer/whitelines.svg')] md:before:bg-contain before:bg-cover before:bg-no-repeat before:bg-center before:absolute before:w-full before:h-full before:inset-0 before:opacity-30"
      )}
    >
      <div className="relative container mx-auto px-[30px]">
        <div
          className={cn(
            "flex flex-col items-center gap-y-[30px]",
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
              "grid font-sans font-light text-[#f5f0e6]",
              "gap-[20px]",
              "md:grid-cols-3 md:gap-x-[20px]"
            )}
          >
            {content.cards.map((card, idx) => (
              <Card key={idx} variant="white">
                <picture>
                  <source
                    type="image/avif"
                    srcSet={[
                      "/avif/640.avif 640w",
                      "/avif/1280.avif 1280w",
                      "/avif/1920.avif 1920w",
                      "/avif/2560.avif 2560w",
                      "/avif/3840.avif 3840w",
                    ]
                      .map((src) => `${card.image.src}${src}`)
                      .join(",")}
                  />
                  <source
                    type="image/webp"
                    srcSet={[
                      "/webp/640.webp 640w",
                      "/webp/1280.webp 1280w",
                      "/webp/1920.webp 1920w",
                      "/webp/2560.webp 2560w",
                      "/webp/3840.webp 3840w",
                    ]
                      .map((src) => `${card.image.src}${src}`)
                      .join(",")}
                  />
                  <img
                    alt={card.image.alt}
                    className="object-cover w-[380px] aspect-video"
                  />
                </picture>
                <CardHeader className="py-7 flex flex-col items-start">
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription className="flex-1">
                    {card.description}
                  </CardDescription>
                  {!!card.link.href && (
                    <Button
                      variant="secondary"
                      className="font-sans font-semibold text-[25px] leading-[30px] uppercase rounded-none"
                      asChild
                    >
                      <Link href={card.link.href}>{card.link.text}</Link>
                    </Button>
                  )}
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
