import {Button} from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {cn} from "@/lib/utils";
import Link from "next/link";
import React from "react";

export const Campaigns = ({
  content,
}: {
  content: {
    title: string;
    descriptions: string[];
    campaigns: {
      title: string;
      body: string;
      href: string;
      image: string;
    }[];
  };
}) => {
  return (
    <div
      className={cn(
        "relative bg-black text-[#f5f0e6] font-sans -mt-1",
        "before:pointer-events-none before:bg-[url('/images/footer/whitelines.svg')] before:bg-cover before:absolute before:w-full before:h-full before:inset-0 before:opacity-30"
      )}
    >
      <div className="relative container px-[30px] md:mx-auto">
        <Carousel className="grid md:grid-cols-3 py-16 font-sans gap-y-6 md:gap-x-10">
          <div className="flex flex-col justify-center">
            <h3
              className={cn(
                "text-[#f5f0e6] font-sans font-bold uppercase",
                "text-[25px] leading-[30px] tracking-normal",
                "md:text-[40px] md:leading-[50px]"
              )}
            >
              {content.title}
            </h3>
            {content.descriptions.map((desc, idx) => (
              <p
                key={idx}
                className={cn(
                  "text-[#f5f0e6] mt-4 font-sans font-light",
                  "text-[18px] leading-[22px] tracking-normal whitespace-pre-line",
                  "md:text-[20px] md:leading-[25px]"
                )}
              >
                {desc}
              </p>
            ))}
            {/* <div className="hidden md:flex md:mt-9 flex-row gap-x-4">
              <CarouselPrevious
                variant="primary"
                className="size-10 [&_svg:not([class*='size-'])]:size-6"
              />
              <CarouselNext
                variant="primary"
                className="size-10 [&_svg:not([class*='size-'])]:size-6"
              />
            </div> */}
          </div>
          <div className="md:col-span-2 flex flex-col gap-y-7">
            <CarouselContent className="">
              {content.campaigns.map(({title, body, href, image}, idx) => {
                const _variant =
                  idx % 3 == 0
                    ? "terciary"
                    : idx % 2 == 0
                      ? "secondary"
                      : "primary";

                return (
                  <CarouselItem
                    key={idx}
                    className="flex basis md:basis-1/2 items-stretch"
                  >
                    <Card variant={_variant} className="max-w-md">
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
                            .map((src) => `${image}${src}`)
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
                            .map((src) => `${image}${src}`)
                            .join(",")}
                        />
                        <img
                          alt={`test0${idx}`}
                          src={image}
                          className="w-full aspect-video object-cover"
                        />
                      </picture>
                      <CardHeader className="flex flex-col py-7 px-5 flex-1 gap-y-[20px]">
                        <div className="flex-1">
                          <CardTitle
                            className={cn(
                              "font-sans font-bold uppercase",
                              "text-[18px] leading-[30px] tracking-[0%]",
                              "md:text-[20px] md:leading-[30px]"
                            )}
                          >
                            {title}
                          </CardTitle>
                          <CardDescription
                            className={cn(
                              "text-white font-sans font-light",
                              "text-[14px] tracking-[0%]",
                              "md:text-[16px]"
                            )}
                          >
                            {body}
                          </CardDescription>
                        </div>
                        <Button
                          variant={_variant}
                          className={cn(
                            "text-white font-sans font-bold rounded-none uppercase",
                            "text-[14px] leading-[25px] tracking-normal"
                          )}
                          asChild
                        >
                          <Link href={href}>Learn more</Link>
                        </Button>
                      </CardHeader>
                    </Card>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </div>
          {/* <div className="md:hidden flex flex-row gap-x-4">
            <CarouselPrevious
              variant="primary"
              className="size-10 [&_svg:not([class*='size-'])]:size-6"
            />
            <CarouselNext
              variant="primary"
              className="size-10 [&_svg:not([class*='size-'])]:size-6"
            />
          </div> */}
        </Carousel>
      </div>
    </div>
  );
};
