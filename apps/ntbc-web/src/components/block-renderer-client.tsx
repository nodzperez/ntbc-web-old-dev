"use client";

import {cn} from "@/lib/utils";
import {
  BlocksRenderer as Renderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";
import Link from "next/link";
import {ComponentPropsWithoutRef, ReactNode} from "react";

const listDiscInside = ({
  children,
  format,
}: {
  children: ReactNode;
  format: "ordered" | "unordered";
}) => {
  return format === "unordered" ? (
    <ul className="font-sans list-disc list-inside">{children}</ul>
  ) : (
    <ol className="font-sans list-disc list-inside">{children}</ol>
  );
};

function isRelativeUrl(url: string) {
  try {
    new URL(url); // Attempt to construct a URL object
    return false; // If successful, it's an absolute URL
  } catch (e) {
    return true; // If it throws an error, it's a relative URL
  }
}

export function BlockRenderer({
  className,
  content,
}: Pick<ComponentPropsWithoutRef<"div">, "className"> & {
  readonly content: BlocksContent;
}) {
  if (!content) return null;

  return (
    <Renderer
      content={content}
      blocks={{
        heading: ({level, children}) => {
          const Tag = `h${level}` as const;
          return (
            <Tag
              className={cn(
                "font-sans",
                {
                  h1: "font-black text-[45px] leading-[50px] tracking-[0em] md:text-[100px] md:leading-[100px] md:tracking-[0em]",
                  h2: "font-semibold text-[40px] leading-[45px] tracking-[0em] md:text-[75px] md:leading-[85px] md:tracking-[0em]",
                  h3: "font-bold text-[25px] leading-[30px] tracking-[0em] md:text-[40px] md:leading-[50px] md:tracking-[0em]",
                  h4: "font-bold text-[25px] leading-[30px] tracking-[0em] md:text-[32px] md:leading-[35px] md:tracking-[0em]",
                  h5: "font-bold text-[20px] leading-[25px] tracking-[0em]",
                  h6: "font-light text-[18px] leading-[22px] tracking-[0em] md:text-[25px] md:leading-[30px]",
                }[Tag],
                className
              )}
            >
              {children}
            </Tag>
          );
        },
        paragraph: ({children}) => (
          <p
            className={cn(
              "font-sans font-light text-[18px] leading-[22px] tracking-[0em] md:text-[25px] md:leading-[30px]",
              className
            )}
          >
            {children}
          </p>
        ),
        list: ({children, format}) => listDiscInside({children, format}),
        link: ({url, children}) => {
          const isInternal = isRelativeUrl(url);

          return (
            <Link
              href={url}
              target={isInternal ? "_self" : "_blank"}
              rel={isInternal ? undefined : "noopener noreferrer"}
              className={cn(
                "underline-offset-4 hover:underline text-primary",
                className
              )}
            >
              {children}
            </Link>
          );
        },
      }}
      modifiers={{
        bold: ({children}) => <span className="font-bold">{children}</span>,
      }}
    />
  );
}
