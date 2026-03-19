import React from "react";
import {MenuIcon, MinusIcon, PlusIcon, XIcon} from "lucide-react";
import Link from "next/link";

import {cn} from "@/lib/utils";
import {NTBCLogo} from "@/components/logos";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {Button} from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiX,
  SiYoutube,
} from "react-icons/si";
import {StickyDonate} from "@/components/sticky-donate";

export const Header = ({showBackdrop = false}: {showBackdrop?: boolean}) => {
  const items: {
    label: string;
    href?: string;
    children?: {label: string; href: string}[];
  }[] = [
    {label: "Home", href: "/"},
    // {
    //   label: "About",
    //   href: "/about",
    //   // children: [
    //   //   {label: "Impact reports", href: "/impact-reports"},
    //   // ],
    // },
    // {label: "What we do", href: "/what-we-do"},
    {
      label: "Projects",
      // href: "/projects",
      children: [
        {label: "Quennell lake project", href: "/projects/quennell-lake"},
        {
          label: "Wildlife recovery fund project",
          href: "/projects/wildlife-recovery-fund",
        },
      ],
    },
    // {label: "Ways to support", href: "/ways-to-support"},
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-30 w-full text-white",
          showBackdrop &&
            "shadow-md bg-black text-white md:bg-white/95 md:backdrop-blur md:supports-[backdrop-filter]:bg-white/60 md:text-black"
        )}
      >
        <div className="px-2 md:px-4 flex flex-1 h-[86px] items-center ">
          <div className="mx-2 my-[12px] flex flex-1 justify-between">
            <div className="flex-1 flex">
              <Link href="/">
                <NTBCLogo
                  className={cn(
                    "h-[52px] fill-white md:fill-black hidden",
                    showBackdrop && "block"
                  )}
                  variant="horizontal"
                />
              </Link>
            </div>
            <StickyDonate showDonate={false} />
            <div className="relative flex items-center gap-x-[18px]">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    className={cn(
                      "z-10 size-auto !p-0 gap-0 mt-0 md:ml-28 md:mr-[21px] md:mt-[35px]",
                      showBackdrop && "mt-0 md:mt-0"
                    )}
                  >
                    <div className={cn("flex flex-col")}>
                      <MenuIcon className="size-10" />
                      <span className="font-sans font-black text-[9px]">
                        MENU
                      </span>
                    </div>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  className={cn(
                    "font-sans text-[#f5f0e6]",
                    "bg-cover",
                    "bg-[url('/images/menu/bg/1/webp/1920.webp')]",
                    "lg:bg-[url('/images/menu/bg/1/webp/2560.webp')]",
                    "xl:bg-[url('/images/menu/bg/1/webp/3840.webp')]",
                    "bg-[url('/images/menu/bg/1/avif/1920.avif')]",
                    "lg:bg-[url('/images/menu/bg/1/avif/2560.avif')]",
                    "xl:bg-[url('/images/menu/bg/1/avif/3840.avif')]"
                  )}
                >
                  <SheetHeader className="flex flex-row flex-1 items-start">
                    <div className="flex-1 flex flex-col">
                      <SheetTitle></SheetTitle>
                      <SheetDescription></SheetDescription>
                    </div>
                    <SheetClose asChild>
                      <Button
                        variant="ghost"
                        className="z-10 size-auto !p-0 gap-0"
                      >
                        <div className={cn("flex flex-col")}>
                          <XIcon className="size-10" />
                          <span className="font-sans font-black text-[9px]">
                            CLOSE
                          </span>
                        </div>
                      </Button>
                    </SheetClose>
                  </SheetHeader>
                  <div className="flex flex-col gap-[7px] md:gap-[17px]">
                    <>
                      {
                        /* Menu content goes here */
                        items.map((item, index) => (
                          <Collapsible
                            defaultOpen={false}
                            key={`menu-item-${index}`}
                            className="flex flex-1 flex-col"
                          >
                            <div className="flex flex-row pe-[10px]">
                              <Button
                                variant="link"
                                className={cn(
                                  "text-[#f5f0e6] justify-start uppercase tracking-[3%]",
                                  "text-[25px] leading-[30px]",
                                  "md:text-[30px] md:leading-[50px]"
                                )}
                                asChild={item.href ? true : false}
                              >
                                {item.href ? (
                                  <Link href={item.href}>{item.label}</Link>
                                ) : (
                                  item.label
                                )}
                              </Button>
                              {item.children && item.children.length > 0 && (
                                <CollapsibleTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-8 group"
                                  >
                                    <>
                                      <PlusIcon
                                        className={cn(
                                          "text-primary stroke-[4]",
                                          "group-data-[state=closed]:block",
                                          "group-data-[state=open]:hidden"
                                        )}
                                      />
                                      <MinusIcon
                                        className={cn(
                                          "text-primary stroke-[4]",
                                          "group-data-[state=open]:block",
                                          "group-data-[state=closed]:hidden"
                                        )}
                                      />
                                    </>
                                  </Button>
                                </CollapsibleTrigger>
                              )}
                            </div>
                            {item.children && item.children.length > 0 && (
                              <CollapsibleContent className="flex flex-col">
                                {item.children.map((subitem, subindex) => (
                                  <Button
                                    key={`menu-subitem-${index}-${subindex}`}
                                    variant="link"
                                    className={cn(
                                      "text-primary flex-1 justify-start uppercase tracking-[3%]",
                                      "text-[13px] leading-[18px]",
                                      "md:text-[15px] md:leading-[20px]"
                                    )}
                                    asChild
                                  >
                                    <Link href={subitem.href}>
                                      {subitem.label}
                                    </Link>
                                  </Button>
                                ))}
                              </CollapsibleContent>
                            )}
                          </Collapsible>
                        ))
                      }
                    </>
                    <>
                      {/* <Button
                        variant="link"
                        className={cn(
                          "font-sans font-semibold justify-start",
                          "text-[13px] leading-[23px]",
                          "md:text-[15px] md:leading-[27px]"
                        )}
                        asChild
                      >
                        <Link href="/contact">Sign up for our newsletter</Link>
                      </Button> */}
                    </>
                    <>
                      <div className="grid grid-cols-5 gap-3.5 items-center justify-items-center self-start px-[16px]">
                        {[
                          {
                            icon: SiInstagram,
                            href: "https://www.instagram.com/naturetrustbc/",
                          },
                          {
                            icon: SiFacebook,
                            href: "https://www.facebook.com/NatureTrustofBC/",
                          },
                          {
                            icon: SiX,
                            href: "https://x.com/NatureTrustofBC",
                          },
                          {
                            icon: SiLinkedin,
                            href: "https://ca.linkedin.com/company/the-nature-trust-of-british-columbia",
                          },
                          {
                            icon: SiYoutube,
                            href: "https://www.youtube.com/user/TheNatureTrust1",
                          },
                        ].map(({icon: Icon, href}, index) => (
                          <Button
                            key={`social-links-${index}`}
                            variant="default"
                            size="icon"
                            className="rounded-full"
                          >
                            <Link href={href}>
                              <Icon className="size-4" />
                            </Link>
                          </Button>
                        ))}
                      </div>
                    </>
                  </div>
                  <SheetFooter className="flex flex-1" />
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
