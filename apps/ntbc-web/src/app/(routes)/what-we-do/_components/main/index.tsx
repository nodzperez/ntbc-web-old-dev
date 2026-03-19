import {Button} from "@/components/ui/button";
import {Card, CardDescription, CardHeader} from "@/components/ui/card";
import {cn} from "@/lib/utils";
import Link from "next/link";
import React from "react";
import {BCCarousel} from "./bc-carousel";
import {BlocksContent} from "@strapi/blocks-react-renderer";
import {BlockRenderer} from "@/components/block-renderer-client";

export const Main = ({
  content,
}: {
  content: {
    main: {
      title: string;
      body: string;
    };
    bccarousel: {
      title: string;
      items: {
        title: string;
        body: string;
        image: string;
        alt: string;
      }[];
    };
    protectbc: {
      title: string;
      cards: {
        description: string;
        image: {
          alt: string;
          src: string;
        };
      }[];
    };
    managing: {
      title: string;
      description: string;
      steps: {
        image: string;
        title: string;
        body: string;
        href?: string;
      }[];
      help: {
        text: string;
        href?: string;
      };
      footing: string;
    };
    zones: {
      title: string;
      description: BlocksContent;
      map: {
        alt: string;
        src: string;
      };
      focus: {
        name: string;
        level: string;
      }[];
      why: {
        title: string;
        description: string;
      };
    };
  };
}) => {
  return (
    <>
      <div className="bg-[url('/images/home/bg/topo.svg')] bg-cover md:bg-bottom bg-top bg-no-repeat">
        <div className="relative z-[1] container px-[30px] md:mx-auto">
          <section className="flex flex-col pt-16 font-sans gap-y-6 md:gap-y-10">
            <div className={cn("", "px-[20px]", "md:px-[100px]")}>
              <p
                className={cn(
                  "font-sans font-semibold",
                  "",
                  "md:text-[45px] md:leading-[55px] tracking-[3%]"
                )}
              >
                {content.main.title}
              </p>
              <p
                className={cn(
                  "font-sans",
                  "",
                  "md:text-[35px] md:leading-[45px] tracking-[3%]"
                )}
              >
                {content.main.body}
              </p>
            </div>
            <div
              className={cn(
                "",
                "px-[20px]",
                "md:h-[609px] md:px-[100px] md:pt-[72px]"
              )}
            >
              <h2
                className={cn(
                  "font-sans font-semibold",
                  "text-[40px] leading-[45px] tracking-[3%]",
                  "md:text-[100px] md:leading-[50px] md:tracking-[3%]"
                )}
              >
                {content.bccarousel.title}
              </h2>
              <div className={cn("flex py-[57px]", "", "")}>
                <BCCarousel items={content.bccarousel.items} />
              </div>
            </div>
          </section>
        </div>
        <div
          className={cn(
            "bg-cover bg-top bg-no-repeat",
            "-mt-[150px] pt-[220px]",
            "md:mt-[0px] md:pt-[220px]",
            "relative before:bg-gradient-to-b before:via-transparent before:to-black before:absolute before:inset-0 before:z-1 before:pointer-events-none",
            "bg-[url('/images/what-we-do/bg/1/webp/1920.webp')]",
            "lg:bg-[url('/images/what-we-do/bg/1/webp/2560.webp')]",
            "xl:bg-[url('/images/what-we-do/bg/1/webp/3840.webp')]"
          )}
        >
          <div className={cn("relative z-10 container px-[30px] md:mx-auto")}>
            <div
              className={cn(
                " flex flex-col items-center",
                "px-[20px] gap-[60px] py-[30px]",
                "md:px-[100px]"
              )}
            >
              <h2
                className={cn(
                  "font-sans font-semibold text-[#f5f0e6] text-center drop-shadow-lg",
                  "text-[25px] leading-[30px] tracking-[3%]",
                  "md:text-[45px] md:leading-[55px] md:tracking-[3%] md:max-w-5xl"
                )}
              >
                {content.protectbc.title}
              </h2>
              <div
                className={cn(
                  "grid",
                  "gap-[20px]",
                  "md:mt-[94px] md:grid-cols-3"
                )}
              >
                {content.protectbc.cards.map((card, idx) => (
                  <Card key={idx} variant="white">
                    <picture>
                      <source
                        type="image/avif"
                        srcSet={[
                          "/avif/640.avif 640w",
                          "/avif/1280.avif 1280w",
                          "/avif/1920.avif 1920w",
                          "/avif/2560.avif 2560w",
                          "/avif/3840.avif 3840w",
                        ]
                          .map((src) => `${card.image.src}${src}`)
                          .join(",")}
                      />
                      <source
                        type="image/webp"
                        srcSet={[
                          "/webp/640.webp 640w",
                          "/webp/1280.webp 1280w",
                          "/webp/1920.webp 1920w",
                          "/webp/2560.webp 2560w",
                          "/webp/3840.webp 3840w",
                        ]
                          .map((src) => `${card.image.src}${src}`)
                          .join(",")}
                      />
                      <img
                        alt={card.image.alt}
                        className="object-cover w-[380px] aspect-video"
                      />
                    </picture>
                    <CardHeader className="py-7">
                      <CardDescription>{card.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-black flex-1 -mt-[2px]">
          <div
            className={cn(
              "relative z-10 container flex flex-col items-center px-[30px] md:mx-auto"
            )}
          >
            <div
              className={cn(
                "flex flex-col",
                "px-[20px] gap-[20px]",
                "md:px-[100px] md:pt-[76px]"
              )}
            >
              <h2
                className={cn(
                  "font-sans font-semibold text-[#f5f0e6]",
                  "",
                  "md:text-[45px] md:leading-[55px] md:tracking-[0%]"
                )}
              >
                {content.managing.title}
              </h2>
              <p
                className={cn(
                  "font-sans font-normal text-[#f5f0e6]",
                  "",
                  "md:text-[35px] md:leading-[45px] md:tracking-[0%]"
                )}
              >
                {content.managing.description}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div
        className={cn(
          "relative bg-black text-[#f5f0e6] font-sans -mt-1",
          "before:pointer-events-none before:bg-[url('/images/footer/whitelines.svg')] md:before:bg-contain before:bg-cover before:bg-no-repeat before:bg-center before:absolute before:w-full before:h-full before:inset-0 before:opacity-30"
        )}
      >
        <div className="relative container px-[30px] md:mx-auto">
          <div
            className={cn(
              "flex flex-col",
              "px-[20px] gap-[50px]",
              "md:px-[100px] md:pt-[76px]"
            )}
          >
            <div
              className={cn(
                "flex flex-col",
                "gap-[72px] gap-y-[30px]",
                "md:mt-[26px] md:gap-y-[50px]"
              )}
            >
              <div className={cn("flex flex-col", "", "md:gap-y-[22px]")}>
                {content.managing.steps.map(
                  ({image, title, body, href}, index) => (
                    <div
                      key={`what-we-do-${index + 1}`}
                      className="grid md:grid-rows-1 md:grid-cols-[90px_minmax(900px,_1fr)] items-center gap-x-[50px]"
                    >
                      <span
                        className={cn(
                          "font-sans font-black text-primary",
                          "text-[100px] text-center",
                          "md:w-[90px] md:text-[150px] md:leading-[150px]"
                        )}
                      >
                        {index + 1}
                      </span>
                      <div
                        className={cn(
                          "p-[12px] border-white border-[10px] flex gap-[45px] justify-center",
                          "flex-col",
                          "md:flex-row"
                        )}
                      >
                        <picture
                          className={cn(
                            "object-cover object-center not-even:w-[322px] aspect-video"
                          )}
                        >
                          <source
                            type="image/avif"
                            srcSet={[
                              "/avif/640.avif 640w",
                              "/avif/1280.avif 1280w",
                              "/avif/1920.avif 1920w",
                              "/avif/2560.avif 2560w",
                              "/avif/3840.avif 3840w",
                            ]
                              .map((src) => `${image}${src}`)
                              .join(",")}
                          />
                          <source
                            type="image/webp"
                            srcSet={[
                              "/webp/640.webp 640w",
                              "/webp/1280.webp 1280w",
                              "/webp/1920.webp 1920w",
                              "/webp/2560.webp 2560w",
                              "/webp/3840.webp 3840w",
                            ]
                              .map((src) => `${image}${src}`)
                              .join(",")}
                          />
                          <img
                            alt="test01"
                            className={cn(
                              "object-cover object-center aspect-video"
                            )}
                          />
                        </picture>
                        <div
                          className={cn(
                            "flex-1 flex flex-col justify-center items-start gap-y-[8px]",
                            "",
                            ""
                          )}
                        >
                          <h3
                            className={cn(
                              "font-sans font-bold text-[#f5f0e6]",
                              "",
                              "md:text-[20px]"
                            )}
                          >
                            {title}
                          </h3>
                          <p
                            className={cn(
                              "font-sans text-[#f5f0e6]",
                              "",
                              "md:text-[16px]"
                            )}
                          >
                            {body}
                          </p>
                          {!!href && (
                            <Button
                              variant="secondary"
                              className="rounded-none uppercase"
                              asChild
                            >
                              <Link href={href}>Dive deeper</Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
              {!!content.managing.help.href && (
                <Button
                  variant="primary"
                  className={cn("rounded-none uppercase self-center", "", "")}
                  asChild
                >
                  <Link href={content.managing.help.href}>
                    {content.managing.help.text}
                  </Link>
                </Button>
              )}
              <p
                className={cn(
                  "font-sans font-bold text-[#f5f0e6] text-center",
                  "",
                  "md:text-[30px] md:leading-[40px] md:tracking-[3%]"
                )}
              >
                {content.managing.footing}
              </p>
              <div className="flex items-center">
                <div
                  className={cn(
                    "grid justify-self-center",
                    "gap-y-[20px]",
                    "md:grid-cols-2"
                  )}
                >
                  <picture className={cn("", "", "md:order-2")}>
                    <source
                      type="image/avif"
                      srcSet={[
                        "/avif/640.avif 640w",
                        "/avif/1280.avif 1280w",
                        "/avif/1920.avif 1920w",
                        "/avif/2560.avif 2560w",
                        "/avif/3840.avif 3840w",
                      ]
                        .map((src) => `${content.zones.map.src}${src}`)
                        .join(",")}
                    />
                    <source
                      type="image/webp"
                      srcSet={[
                        "/webp/640.webp 640w",
                        "/webp/1280.webp 1280w",
                        "/webp/1920.webp 1920w",
                        "/webp/2560.webp 2560w",
                        "/webp/3840.webp 3840w",
                      ]
                        .map((src) => `${content.zones.map.src}${src}`)
                        .join(",")}
                    />
                    <img alt={content.zones.map.alt} />
                  </picture>
                  <div
                    className={cn(
                      "flex flex-col",
                      "gap-y-[20px]",
                      "md:order-1"
                    )}
                  >
                    <h3
                      className={cn(
                        "font-sans font-bold text-[#f5f0e6]",
                        "",
                        "md:text-[40px] md:leading-[50px] md:tracking-[3%]"
                      )}
                    >
                      {content.zones.title}
                    </h3>
                    <BlockRenderer content={content.zones.description} />
                    {/* <p
                      className={cn(
                        "font-sans font-light text-[#f5f0e6]",
                        "",
                        "md:text-[25px] md:leading-[30px] md:tracking-[0%]"
                      )}
                    >
                      {content.zones.description}
                    </p> */}
                    <ul className="ml-[20px] text-[#f5f0e6] list-disc list-outside">
                      {content.zones.focus.map((zone, idx) => (
                        <li key={idx}>
                          <div
                            className={cn(
                              "flex flex-col font-sans font-light text-[#f5f0e6]",
                              "",
                              "md:text-[16px] md:leading-[20px] md:tracking-[0%]"
                            )}
                          >
                            <span
                              className={cn(
                                "",
                                "md:text-[25px] md:leading-[30px] md:tracking-[0%]"
                              )}
                            >
                              {zone.name}
                            </span>
                            {zone.level}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={cn(
                "flex flex-col items-center text-[#f5f0e6]",
                "gap-[8px]",
                "md:mb-[140px]"
              )}
            >
              <h3
                className={cn(
                  "font-sans font-bold text-center uppercase",
                  "",
                  "md:text-[40px] md:leading-[50px] md:tracking-[3%] md:max-w-[868px]"
                )}
              >
                {content.zones.why.title}
              </h3>
              <p
                className={cn(
                  "font-sans font-light text-center",
                  "",
                  "md:text-[25px] md:leading-[30px] md:tracking-[0%] md:max-w-[868px]"
                )}
              >
                {content.zones.why.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
