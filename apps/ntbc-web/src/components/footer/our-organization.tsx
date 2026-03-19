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
import Link from "next/link";
import {useMemo} from "react";
import {useBoolean} from "usehooks-ts";

const OurOrganization = ({
  content,
}: {
  content: {
    title: string;
    links: {
      text: string;
      href: string;
    }[];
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
        <CollapsibleContent className="flex flex-col gap-2">
          {content.links.map((subitem, idx) => {
            return (
              <Button
                key={idx}
                asChild
                variant="link"
                size="sm"
                className="font-sans text-[#f5f0e6] items-center justify-start px-4"
              >
                <Link href={subitem.href}>{subitem.text}</Link>
              </Button>
            );
          })}
        </CollapsibleContent>
      </Collapsible>
    </>
  );
};

export default OurOrganization;
