"use client";

import React from "react";
import {Header} from "./header";
import {cn} from "@/lib/utils";
import {NTBCLogo} from "@/components/logos";
import {useScrolled} from "@/hooks/use-scrolled";

export const Hero = ({image, title}: {image: string; title: string}) => {
  const scrolled = useScrolled(86);

  return (
    <>
      <Header showBackdrop={scrolled} />
      <div
        className={cn(
          "flex flex-col justify-between relative mt-[-86px] border-white bg-cover bg-center",
          "before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:bg-linear-to-b before:from-black/30 before:via-transparent before:to-black/30",
          "px-[7px] pt-[7px] pb-[35px] border-[5px] h-[391px]",
          "md:px-[87px] md:pt-[47px] md:pb-[65px] md:border-[10px] md:h-[614px]"
        )}
        style={{backgroundImage: `url('${image}')`}}
      >
        <NTBCLogo
          id="logo"
          className={cn("fill-white z-10", "w-32", "md:w-60")}
          style={{opacity: 1}}
        />
        <h1
          className={cn(
            "text-[#f5f0e6] z-10 font-sans font-black uppercase tracking-[0%]",
            "text-[45px] leading-[50px]",
            "md:text-[100px] md:leading-[100px]"
          )}
        >
          {title}
        </h1>
      </div>
    </>
  );
};
