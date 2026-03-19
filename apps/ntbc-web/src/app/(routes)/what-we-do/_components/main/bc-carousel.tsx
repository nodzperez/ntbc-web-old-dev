"use client";
import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";
import {ArrowLeftIcon, ArrowRightIcon} from "lucide-react";
import React, {useCallback, useMemo, useState} from "react";

export const BCCarousel = ({
  items,
}: {
  items: {image: string; alt: string; title: string; body: string}[];
}) => {
  const [index, setIndex] = useState(0);

  const item = useMemo(() => items[index], [items, index]);

  const canGoBackwards = useMemo(() => index > 0, [index]);
  const canGoForward = useMemo(
    () => index < items.length - 1,
    [items.length, index]
  );

  const go = useCallback(
    (step: number) => setIndex((index) => index + step),
    []
  );

  return (
    <div className={cn("grid gap-[50px]", "", "md:grid-cols-2")}>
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
            .map((src) => `${item.image}${src}`)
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
            .map((src) => `${item.image}${src}`)
            .join(",")}
        />
        <img
          className="border-[5px] md:border-[10px] border-white"
          alt={item.alt}
        />
      </picture>
      <div className={cn("flex flex-col gap-[9px] justify-center text-black")}>
        <h3 className="font-sans font-bold md:text-[40px] md:leading-[50px] md:tracking-[3%]">
          {item.title}
        </h3>
        <p className="font-sans font-light md:text-[25px] md:leading-[30px] md:tracking-[0%]">
          {item.body}
        </p>
        <div className="flex gap-[27px]">
          <Button
            variant="primary"
            size="icon"
            className="rounded-full"
            disabled={!canGoBackwards}
            onClick={() => go(-1)}
          >
            <ArrowLeftIcon className="size-[18px]" />
          </Button>
          <Button
            variant="primary"
            size="icon"
            className="rounded-full"
            disabled={!canGoForward}
            onClick={() => go(1)}
          >
            <ArrowRightIcon className="size-[18px]" />
          </Button>
        </div>
      </div>
    </div>
  );
};
