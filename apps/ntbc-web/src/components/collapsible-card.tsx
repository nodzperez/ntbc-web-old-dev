import {cn} from "@/lib/utils";
import {Card, CardContent, CardFooter} from "./ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {Button} from "./ui/button";
import {ChevronDownIcon, ChevronUpIcon} from "lucide-react";
import {ComponentProps, ReactNode} from "react";

export const CollapsibleCard = ({
  title,
  body,
  collapsibleBody,
  className,
  open,
  onOpenChange,
}: Omit<
  ComponentProps<typeof Card> & ComponentProps<typeof Collapsible>,
  "title"
> & {
  title: ReactNode;
  body?: ReactNode;
  collapsibleBody?: ReactNode;
}) => (
  <Card className={cn(className, "block")}>
    {title}
    <Collapsible open={open} onOpenChange={onOpenChange}>
      <CardContent className="px-0 mt-[16px]">
        {body}
        <CollapsibleContent className="mt-[16px] space-y-[16px]">
          {collapsibleBody}
        </CollapsibleContent>
      </CardContent>
      {collapsibleBody && (
        <CardFooter className="relative flex flex-1 justify-center">
          <CollapsibleTrigger asChild>
            <Button
              variant="primary"
              size="icon"
              className="group rounded-full absolute shadow-md top-[18px]"
            >
              <ChevronDownIcon className="block group-[&[data-state=open]]:hidden size-[18px]" />
              <ChevronUpIcon className="hidden group-[&[data-state=open]]:block size-[18px]" />
            </Button>
          </CollapsibleTrigger>
        </CardFooter>
      )}
    </Collapsible>
  </Card>
);
