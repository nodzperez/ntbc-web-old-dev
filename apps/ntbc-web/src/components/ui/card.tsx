import * as React from "react";

import {cn} from "@/lib/utils";
import {cva, VariantProps} from "class-variance-authority";

const cardVariants = cva("font-sans", {
  variants: {
    variant: {
      default: cn(
        "bg-[#f1eee9] relative text-card-foreground flex flex-col gap-6 rounded-xl border py-4 px-2 shadow-sm"
        //"before:absolute before:top-0 before:left-0 before:w-full before:h-full before:blur-[2px] before:sepia-[20%] before:bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20600%20600%22%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20style%3D%27filter%3A%20grayscale%28%29%20sepia%2850%25%29%27%3E%3Cfilter%20id%3D%27noiseFilter%27%3E%3CfeTurbulence%20type%3D%27fractalNoise%27%20baseFrequency%3D%270.02%27%20numOctaves%3D%27100%27%20stitchTiles%3D%27stitch%27%2F%3E%3CfeGaussianBlur%20stdDeviation%3D%227%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%27100%25%27%20height%3D%27100%25%27%20filter%3D%27url%28%23noiseFilter%29%27%2F%3E%3C%2Fsvg%3E')] before:rounded-xl before:z-0"
      ),
      paper:
        "bg-[url('/images/paper.png')] relative text-card-foreground flex flex-col gap-6 rounded-xl border py-4 px-2 shadow-sm",
      white:
        "bg-card text-card-foreground flex flex-col rounded-none border-[10px] border-card p-0",
      primary:
        "bg-card-foreground text-card flex flex-col rounded-none border-[10px] border-primary p-0",
      secondary:
        "bg-card-foreground text-card flex flex-col rounded-none border-[10px] border-secondary p-0",
      terciary:
        "bg-card-foreground text-card flex flex-col rounded-none border-[10px] border-terciary p-0",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

function Card({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return (
    <div
      data-slot="card"
      className={cn(cardVariants({variant, className}))}
      {...props}
    />
  );
}

function CardHeader({className, ...props}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header z-[1] grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      )}
      {...props}
    />
  );
}

function CardTitle({className, ...props}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  );
}

function CardDescription({className, ...props}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

function CardAction({className, ...props}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  );
}

function CardContent({className, ...props}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6", className)}
      {...props}
    />
  );
}

function CardFooter({className, ...props}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
