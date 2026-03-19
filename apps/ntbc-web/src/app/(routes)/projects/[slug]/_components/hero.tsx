"use client";

import {Project} from "@/actions/project";
import {Header} from "@/components/header";
import {NTBCLogo} from "@/components/logos";
import {Button} from "@/components/ui/button";
import {useScrolled} from "@/hooks/use-scrolled";
import {cn} from "@/lib/utils";
import {CircleQuestionMarkIcon} from "lucide-react";
import React from "react";

export const Hero = ({project}: {project: Project}) => {
  const {image, projectName: title, local, rea} = project;
  const scrolled = useScrolled(86);

  return (
    <>
      <Header showBackdrop={scrolled} />
      <div
        className={cn(
          "h-screen flex flex-col justify-between relative mt-[-86px] border-white bg-cover",
          "before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:bg-linear-to-b before:from-black/30 before:via-transparent before:to-black/30 before:pointer-events-none",
          "px-[7px] pt-[7px] pb-[35px] border-[5px]",
          "md:px-[87px] md:pt-[47px] md:pb-[65px] md:border-[10px]"
        )}
        style={{backgroundImage: `url('${image}/webp/1920.webp')`}}
      >
        <NTBCLogo
          id="logo"
          className={cn("fill-white z-1", "w-32", "md:w-60")}
          style={{opacity: 1}}
        />
        <div
          className={cn(
            "relative mt-[40px] mx-[11px] z-1 flex-1 flex justify-between",
            "flex-col",
            "md:gap-[80px] md:flex-row md:mx-0"
          )}
        >
          <div className={cn("flex-1 flex flex-col justify-center")}>
            <h1
              className={cn(
                "text-[#f5f0e6] font-sans font-black uppercase tracking-[0%]",
                "text-[45px] leading-[50px]",
                "md:text-[100px] md:leading-[100px]"
              )}
            >
              {title}
            </h1>
            <h2
              className={cn(
                "text-[#f5f0e6] font-sans font-black uppercase tracking-[0%]",
                "text-[30px] leading-[40px]",
                "md:text-[25px] md:leading-[40px]"
              )}
            >
              {local}
            </h2>
          </div>
          {rea && (
            <div
              className={cn(
                "flex text-[#f5f0e6] font-sans gap-x-[20px] items-center",
                "md:flex-col md:self-end md:items-start"
              )}
            >
              <h1
                className={cn(
                  "font-sans font-semibold",
                  "text-[200px] leading-[100px]",
                  "text-[100px] leading-[100px]"
                )}
              >
                {rea}
              </h1>
              <div
                className={cn(
                  "font-light flex flex-col",
                  "text-[25px] leading-[30px]",
                  "md:text-[25px] md:leading-[30px]"
                )}
              >
                <div className="flex items-center">
                  <span className="font-bold">R</span>elative
                </div>
                <div className="flex items-center">
                  <span className="font-bold">E</span>cological
                </div>
                <div className="flex items-center">
                  <div>
                    <span className="font-bold">A</span>ssessment
                  </div>
                  <Button variant="link" size="sm" className="text-[#f5f0e6]">
                    <CircleQuestionMarkIcon />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
