"use client";
import {ComponentPropsWithoutRef} from "react";
import {useMotionValue, motion, animate, useTransform} from "motion/react";

export default function Counter({
  value,
  className,
}: Pick<ComponentPropsWithoutRef<"span">, "className"> & {value: number}) {
  const count = useMotionValue(0);
  const rounded = useTransform(() =>
    Math.round(count.get()).toLocaleString("en-US")
  );

  return (
    <motion.span
      className={className}
      // run only the first time it enters the viewport
      viewport={{once: true, amount: 0.6}}
      onViewportEnter={() => {
        animate(count, value, {duration: 0.5});
      }}
    >
      {rounded}
    </motion.span>
  );
}
