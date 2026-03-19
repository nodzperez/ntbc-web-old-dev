import React from "react";
import {ChevronRightIcon} from "lucide-react";
import Link from "next/link";
import {Button} from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {cn} from "@/lib/utils";
import Counter from "@/components/counter";

export const WhatWeDo = ({
  content,
}: {
  content: {
    title: string;
    description: string;
    button: {
      text: string;
      href: string;
    };
    protected: {
      heading: number;
      text: string;
    };
    how2help: {
      title: string;
      body: string;
      href?: string;
    }[];
  };
}) => {
  return (
    <div className="relative before:absolute before:inset-0 before:pointer-events-none before:opacity-50 before:bg-[url('/images/home/bg/topo.svg')] before:bg-cover before:bg-top before:bg-no-repeat">
      <div className="relative z-[1] container px-[30px] md:mx-auto md:pb-56 mb-[60px] md:mb-0">
        <section className="flex flex-col pt-16 font-sans gap-y-6 md:gap-y-10">
          <div className="grid md:grid-cols-2 gap-y-9 md:gap-x-16">
            <picture className="md:order-1">
              <source
                type="image/avif"
                srcSet={[
                  "/images/home/1/avif/640.avif 640w",
                  "/images/home/1/avif/1280.avif 1280w",
                  "/images/home/1/avif/1920.avif 1920w",
                  "/images/home/1/avif/2560.avif 2560w",
                  "/images/home/1/avif/3840.avif 3840w",
                ].join(",")}
              />
              <source
                type="image/webp"
                srcSet={[
                  "/images/home/1/webp/640.webp 640w",
                  "/images/home/1/webp/1280.webp 1280w",
                  "/images/home/1/webp/1920.webp 1920w",
                  "/images/home/1/webp/2560.webp 2560w",
                  "/images/home/1/webp/3840.webp 3840w",
                ].join(",")}
              />
              <img
                alt="image-what-we-do"
                className="border-[5px] border-white aspect-video shadow-md flex-1 "
              />
            </picture>
            <div className="flex flex-col justify-center items-start flex-1 gap-y-[18px] md:gap-y-[30px] md:max-w-[500px]">
              <div className="flex flex-col gap-y-2 md:gap-y-2.5">
                <h3 className="font-bold text-[25px] leading-[30px] tracking-[2%] md:text-[40px] md:leading-[50px] md:tracking-[3%] uppercase">
                  {content.title}
                </h3>
                <p className="font-light text-[18px] leading-[22px] tracking-normal md:text-[25px] md:leading-[30px]">
                  {content.description}
                </p>
              </div>
              <Button
                variant="dark"
                className="rounded-none text-[14px] md:text-[20px] uppercase"
                asChild
              >
                <Link href={content.button.href}>{content.button.text}</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
      <div
        className={cn(
          "bg-cover bg-top bg-no-repeat -mt-[350px] md:-mt-[500px] pt-[350px]",
          "relative before:pointer-events-none before:bg-gradient-to-b before:via-transparent before:to-black before:absolute before:inset-0 before:z-1",
          "bg-[url('/images/home/bg/1/webp/1920.webp')]",
          "lg:bg-[url('/images/home/bg/1/webp/2560.webp')]",
          "xl:bg-[url('/images/home/bg/1/webp/3840.webp')]"
        )}
      >
        <div className="relative z-10 container px-[30px] md:mx-auto">
          <div className="pt-8 pb-14 flex flex-col items-center drop-shadow-md">
            <span className="text-[#f5f0e6] font-extrabold text-[55px] leading-[100%] md:text-[150px]">
              <Counter value={content.protected.heading} />+
            </span>
            <span className="text-[#f5f0e6] font-bold text-[15px] md:text-[35px] uppercase">
              {content.protected.text}
            </span>
          </div>
          <div className="flex flex-col md:grid md:grid-cols-3 gap-8 md:gap-[21px]">
            {content.how2help.map(({title, body, href}, idx) => {
              return (
                <Card
                  key={idx}
                  variant="paper"
                  className="relative px-[40px] py-[35px] justify-center"
                >
                  <CardHeader className="p-0">
                    <CardTitle
                      className={cn(
                        "text-black font-sans font-bold tracking-[0%] uppercase",
                        "text-[25px] leading-[30px]",
                        "md:text-[32px] md:leading-[35px]"
                      )}
                    >
                      {title}
                    </CardTitle>
                    <CardDescription
                      className={cn(
                        "text-black font-sans font-light tracking-[0%]",
                        "text-[18px] leading-[22px]",
                        "md:text-[20px] md:leading-[25px]"
                      )}
                    >
                      {body}
                    </CardDescription>
                  </CardHeader>
                  {!!href && (
                    <Button
                      variant="primary"
                      className="absolute rounded-full size-11 -bottom-6 right-4 shadow-md"
                      asChild
                    >
                      <Link href={href}>
                        <ChevronRightIcon className="size-8" />
                      </Link>
                    </Button>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
