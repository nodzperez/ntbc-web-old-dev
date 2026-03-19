import React from "react";
import {Footer} from "@/components/footer";
import {cn} from "@/lib/utils";
import {getProject} from "@/actions/project";
import {BlockRenderer} from "@/components/block-renderer-client";
import {Hero} from "./_components/hero";

export default async function Page({
  params,
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;

  console.log("Project slug:", slug);

  const project = await getProject(slug);

  if (!project) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
        <p className="text-lg">
          The project you are looking for does not exist.
        </p>
      </div>
    );
  }

  const {why, content} = project;

  return (
    <>
      <div className="mb-1">
        {
          /** Hero */
          <Hero project={project} />
        }
        {
          /** Why It Matters Section */
          <div
            className={cn(
              "bg-no-repeat bg-cover bg-top bg-[url('/images/brown-lines.png')]",
              "px-[20px] py-[60px]",
              "md:p-[100px]"
            )}
          >
            <div
              className={cn(
                "grid",
                "gap-[40px]",
                "md:grid-cols-2 md:gap-[100px] md:items-center"
              )}
            >
              <picture className="md:order-1">
                <source
                  type="image/avif"
                  srcSet={[
                    "/avif/640.avif 640w",
                    "/avif/1280.avif 1280w",
                    "/avif/1920.avif 1920w",
                    "/avif/2560.avif 2560w",
                    "/avif/3840.avif 3840w",
                  ]
                    .map((src) => `${why.image}${src}`)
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
                    .map((src) => `${why.image}${src}`)
                    .join(",")}
                />
                <img
                  alt="image-what-we-do"
                  className="border-[5px] border-white aspect-video object-center object-cover shadow-md flex-1 "
                />
              </picture>
              <div className="flex flex-col gap-[9px]">
                <h3
                  className={cn(
                    "font-sans font-bold uppercase",
                    "text-[25px] leading-[30px] tracking-[3%]",
                    "md:text-[40px] md:leading-[50px] md:tracking-[3%]"
                  )}
                >
                  Why It Matters
                </h3>
                <BlockRenderer content={why.text} />
              </div>
            </div>
          </div>
        }
        <div
          className={cn(
            "bg-white flex flex-col",
            "gap-[5px] p-[5px]",
            "md:gap-[10px] md:p-[10px]"
          )}
        >
          {content.map((item, index) => (
            <React.Fragment key={`project-content-item-${index}`}>
              {Array.isArray(item) ? (
                <>
                  <div
                    className={cn(
                      "flex",
                      "flex-col gap-[5px] min-h-[540px]",
                      "md:flex-row md:gap-[10px] md:min-h-[675px]"
                    )}
                  >
                    {item.map((subItem, subIndex) => (
                      <React.Fragment
                        key={`project-content-item-${index}-${subIndex}`}
                      >
                        <div
                          className={cn(
                            "relative grid grid-rows-2",
                            "bg-center bg-cover",
                            subItem.watermark &&
                              "before:pointer-events-none before:bg-[url('/images/footer/whitelines.svg')] before:bg-cover before:absolute before:w-full before:h-full before:inset-0 before:opacity-30"
                          )}
                          style={{
                            backgroundImage: `url('${subItem.image}/webp/1920.webp')`,
                          }}
                        >
                          {subItem.caption && (
                            <div
                              className={cn(
                                "bg-[url('/images/paper.png')]",
                                "flex flex-col p-[30px] gap-[9px]",
                                "m-[10px] md:p-[50px]",
                                subIndex % 2 === 0
                                  ? "row-start-2 self-end"
                                  : "row-start-1 self-start"
                              )}
                            >
                              <h3
                                className={cn(
                                  "font-sans font-bold tracking-[3%] uppercase whitespace-pre-line",
                                  "text-[25px] leading-[30px]",
                                  "md:text-[40px] md:leading-[50px]"
                                )}
                              >
                                {subItem.caption.title}
                              </h3>
                              <p
                                className={cn(
                                  "font-sans font-light tracking-[0%] whitespace-pre-line",
                                  "text-[18px] leading-[22px]",
                                  "md:text-[25px] md:leading-[30px]"
                                )}
                              >
                                {subItem.caption.text}
                              </p>
                            </div>
                          )}
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div
                    className={cn(
                      "relative grid",
                      "md:grid-cols-2",
                      item.title || "h-[540px] md:h-[675px]",
                      "bg-center bg-cover",
                      item.bg &&
                        item.bg === "primary" &&
                        "bg-primary -m-[5px] md:-m-[10px] !mt-0",
                      item.bg &&
                        item.bg === "secondary" &&
                        "bg-secondary -m-[5px] md:-m-[10px] !mt-0",
                      item.bg &&
                        item.bg === "terciary" &&
                        "bg-terciary -m-[5px] md:-m-[10px] !mt-0",
                      item.watermark &&
                        "before:pointer-events-none before:bg-[url('/images/footer/whitelines.svg')] before:bg-cover before:absolute before:w-full before:h-full before:inset-0 before:opacity-25"
                    )}
                    style={{
                      backgroundImage: `url('${item.image}/webp/1920.webp')`,
                    }}
                  >
                    {item.caption ? (
                      <div
                        className={cn(
                          "bg-[url('/images/paper.png')]",
                          "flex flex-col p-[30px] gap-[9px]",
                          "m-[10px] md:p-[50px]",
                          index % 2 === 0
                            ? "col-start-2 self-end"
                            : "col-start-1 self-start"
                        )}
                      >
                        <h3
                          className={cn(
                            "font-sans font-bold tracking-[3%] uppercase whitespace-pre-line",
                            "text-[25px] leading-[30px]",
                            "md:text-[40px] md:leading-[50px]"
                          )}
                        >
                          {item.caption.title}
                        </h3>
                        <p
                          className={cn(
                            "font-sans font-light tracking-[0%] whitespace-pre-line",
                            "text-[18px] leading-[22px]",
                            "md:text-[25px] md:leading-[30px]"
                          )}
                        >
                          {item.caption.text}
                        </p>
                      </div>
                    ) : (
                      <div
                        className={cn(
                          "col-span-2 flex flex-col",
                          "px-[20px] py-[60px] gap-y-[8px]",
                          "md:px-[100px] md:py-[85px] md:gap-y-[9px]"
                        )}
                      >
                        <h3
                          className={cn(
                            "font-sans font-bold text-white uppercase whitespace-pre-line",
                            "text-[25px] leading-[30px]",
                            "md:text-[40px] md:leading-[50px]"
                          )}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={cn(
                            "font-sans font-light text-white whitespace-pre-line",
                            "text-[18px] leading-[22px]",
                            "md:text-[25px] md:leading-[30px]"
                          )}
                        >
                          {item.content}
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
