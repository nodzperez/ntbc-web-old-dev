"use client";

import {
  Timeline,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
} from "@/components/ui/timeline";
import {cn} from "@/lib/utils";
import {useState} from "react";

export const AboutTimeline = ({items}: {items: {[key: string]: string}[]}) => {
  const [value, setValue] = useState(0);

  return (
    <div
      className="bg-cover bg-top bg-no-repeat"
      style={{
        backgroundImage: "url('/images/about-us/timeline/20/webp/3840.webp')",
      }}
    >
      <div className="relative z-[1] container px-[30px] md:mx-auto md:pb-[120px]">
        <section className="flex flex-col pt-16 font-sans gap-y-6 md:gap-y-10">
          <div className={cn("", "px-[20px]", "md:px-[100px]")}></div>
          <Timeline
            defaultValue={0}
            value={value}
            onValueChange={(value: number) => setValue(value)}
            className="ms-32"
          >
            {items.map((item, index) => (
              <TimelineItem
                key={item.id}
                step={index}
                className="group-data-[orientation=vertical]/timeline:sm:ms-32"
              >
                <TimelineHeader className="h-[144px]">
                  <TimelineSeparator className="bg-[#F5F0E6]" />
                  <TimelineDate className="text-[#F5F0E6] group-data-[orientation=vertical]/timeline:sm:absolute group-data-[orientation=vertical]/timeline:sm:-left-32 group-data-[orientation=vertical]/timeline:sm:w-20 group-data-[orientation=vertical]/timeline:sm:text-right">
                    {item.date}
                  </TimelineDate>
                  <TimelineIndicator className="bg-[#F5F0E6] border-[#F5F0E6]" />
                </TimelineHeader>
              </TimelineItem>
            ))}
          </Timeline>
        </section>
      </div>
    </div>
  );
};
