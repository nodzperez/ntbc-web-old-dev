"use client";

import {Button} from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {useIsMobile} from "@/hooks/use-is-mobile";
import {cn} from "@/lib/utils";
import {MinusIcon, PlusIcon} from "lucide-react";
import React, {useMemo} from "react";
import {useBoolean} from "usehooks-ts";

const ConnectWithUs = ({
  content,
}: {
  content: {
    title: string;
    contacts: string[];
    address: string[];
    charitable: string;
  };
}) => {
  const isMobile = useIsMobile(1024);

  const {value, toggle} = useBoolean(!isMobile);

  const isOpen = useMemo(() => {
    if (isMobile) {
      return value;
    } else {
      return true;
    }
  }, [isMobile, value]);

  return (
    <>
      <Collapsible
        open={isOpen}
        onOpenChange={toggle}
        className="flex flex-col lg:gap-4"
      >
        <div className="flex items-center justify-between gap-4 px-4">
          <h4
            className={cn(
              "font-sans font-black uppercase text-[#f5f0e6]",
              "",
              "lg:text-[18px] lg:leading-[27px] lg:tracking-[0%]"
            )}
          >
            {content.title}
          </h4>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8 lg:hidden">
              <>
                <PlusIcon
                  className={cn("text-primary block", value && "hidden")}
                />
                <MinusIcon
                  className={cn("text-primary hidden", value && "block")}
                />
              </>
            </Button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className="flex flex-col gap-2 px-4">
          <ul>
            {content.contacts.map((c, idx) => (
              <li key={idx}>{c}</li>
            ))}
          </ul>
          <ul>
            <li>{content.charitable}</li>
          </ul>
          <ul>
            {content.address.map((a, idx) => (
              <li key={idx}>{a}</li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </>
  );
};

export default ConnectWithUs;
