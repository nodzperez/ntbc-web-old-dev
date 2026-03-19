import {cn} from "@/lib/utils";
import {Footer} from "@/components/footer";
import {Hero} from "@/components/hero";

export default function Page() {
  return (
    <>
      <div className="bg-no-repeat bg-cover bg-bottom">
        <Hero
          image={"/images/about-us/header/1/webp/3840.webp"}
          title={"IRREPLACEABLE BC"}
        />
        <>
          <div className="bg-[url('/images/home/bg/topo.svg')] bg-cover bg-top bg-no-repeat">
            <div className="relative z-[1] container px-[30px] md:mx-auto md:pb-[120px]">
              <section className="flex flex-col pt-16 font-sans gap-y-6 md:gap-y-10">
                <div className={cn("", "px-[20px]", "md:px-[100px]")}>
                  <p
                    className={cn(
                      "font-sans font-semibold",
                      "",
                      "md:text-[45px] md:leading-[55px] tracking-[3%]"
                    )}
                  >
                    We protect BC’s unique, vulnerable, and at-risk species by
                    buying, restoring, and managing their habitats—for their
                    future and ours.
                  </p>
                </div>
                <div
                  className={cn(
                    "grid gap-y-9",
                    "px-[20px]",
                    "md:grid-cols-2 md:px-[100px] md:gap-x-16 md:items-center"
                  )}
                >
                  <picture className="md:order-1 self-stretch flex items-stretch">
                    <source
                      type="image/avif"
                      srcSet={[
                        "/images/about-us/2/avif/640.avif 640w",
                        "/images/about-us/2/avif/1280.avif 1280w",
                        "/images/about-us/2/avif/1920.avif 1920w",
                        "/images/about-us/2/avif/2560.avif 2560w",
                        "/images/about-us/2/avif/3840.avif 3840w",
                      ].join(",")}
                    />
                    <source
                      type="image/webp"
                      srcSet={[
                        "/images/about-us/2/webp/640.webp 640w",
                        "/images/about-us/2/webp/1280.webp 1280w",
                        "/images/about-us/2/webp/1920.webp 1920w",
                        "/images/about-us/2/webp/2560.webp 2560w",
                        "/images/about-us/2/webp/3840.webp 3840w",
                      ].join(",")}
                    />
                    <img
                      alt="image-about-us"
                      className="border-[5px] border-white aspect-video shadow-md flex-1 object-cover"
                    />
                  </picture>
                  <div className="flex flex-col justify-center items-start flex-1 gap-y-2 md:gap-y-2.5 md:py-[60px]">
                    <h3 className="font-bold text-[25px] leading-[30px] tracking-[2%] md:text-[40px] md:leading-[50px] md:tracking-[3%] uppercase">
                      WHY OUR WORK MATTERS
                    </h3>
                    <p className="font-semibold text-[18px] leading-[22px] tracking-normal md:text-[25px] md:leading-[30px]">
                      BC is the most biodiverse province in Canada. More than
                      50,000 species live here.
                    </p>
                    <p className="font-light text-[18px] leading-[22px] tracking-normal md:text-[25px] md:leading-[30px]">
                      Biodiversity is essential to life on Earth. Not only do a
                      variety of organisms maintain the air, water, and soil of
                      our planet’s ecosystems, but they also provide food,
                      shelter, clothing, medicine, and the other necessities of
                      life.
                    </p>
                    <p className="font-light text-[18px] leading-[22px] tracking-normal md:text-[25px] md:leading-[30px]">
                      What’s the best way to protect biodiversity? By preserving
                      and caring for the critical habitats plants and animals
                      call home.
                    </p>
                  </div>
                </div>
              </section>
            </div>
            <div
              className={cn(
                "bg-cover bg-top bg-no-repeat",
                "-mt-[150px] pt-[250px]",
                "md:-mt-[550px] md:pt-[650px]",
                "relative before:bg-gradient-to-b before:via-transparent before:to-black  before:absolute before:inset-0 before:z-1",
                "bg-[url('/images/about-us/bg/1/webp/1920.webp')]",
                "lg:bg-[url('/images/about-us/bg/1/webp/2560.webp')]",
                "xl:bg-[url('/images/about-us/bg/1/webp/3840.webp')]"
              )}
            >
              <div
                className={cn("relative z-10 container px-[30px] md:mx-auto")}
              >
                <div
                  className={cn(
                    " flex flex-col items-center",
                    "px-[20px]",
                    "md:pb-[100px] md:px-[100px] md:gap-[20px]"
                  )}
                >
                  <h2
                    className={cn(
                      "font-sans font-semibold text-[#f5f0e6] text-center drop-shadow",
                      "text-[25px] leading-[30px] tracking-[3%]",
                      "md:text-[45px] md:leading-[55px] md:tracking-[3%] md:max-w-5xl"
                    )}
                  >
                    OUR MISSION
                  </h2>
                  <h2
                    className={cn(
                      "font-sans font-semibold text-[#f5f0e6] text-center drop-shadow",
                      "text-[25px] leading-[30px] tracking-[3%]",
                      "md:text-[45px] md:leading-[55px] md:tracking-[3%]"
                    )}
                  >
                    To conserve BC’s unique and rich biodiversity forever by
                    securing, restoring, and maintaining their habitats.
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </>
        <>
          <div
            className={cn(
              "relative bg-black text-[#f5f0e6] font-sans -mt-1",
              "before:pointer-events-none before:bg-[url('/images/footer/whitelines.svg')] before:bg-cover before:absolute before:w-full before:h-full before:inset-0 before:opacity-30"
            )}
          >
            <div
              className={cn(
                "relative z-[1] container px-[30px]",
                "pt-[50px]",
                "md:mx-auto md:pb-[54px]"
              )}
            >
              <div
                className={cn(
                  " flex flex-col items-center",
                  "px-[20px] gap-[16px]",
                  "md:pb-[100px] md:px-[100px] md:gap-[40px]"
                )}
              >
                <h2
                  className={cn(
                    "font-sans font-semibold text-[#f5f0e6] drop-shadow uppercase",
                    "text-start text-[25px] leading-[30px] tracking-[3%]",
                    "md:text-center md:text-[45px] md:leading-[55px] md:tracking-[3%] md:max-w-5xl"
                  )}
                >
                  Our IMPACT: BY THE NUMBERS
                </h2>
                <div
                  className={cn(
                    "grid",
                    "gap-[16px]",
                    "md:grid-cols-3 md:gap-[20px]"
                  )}
                >
                  {[
                    {
                      key: "500+",
                      title: "conservation areas protected forever",
                      body: "More than 500 conservation areas provide habitats and wild spaces of unspoiled nature.",
                    },
                    {
                      key: "50,000+",
                      title: "species benefitted",
                      body: "An incredible biodiversity of species, including humans, stands to thrive from our work.",
                    },
                    {
                      key: "180,000",
                      title: "acres conserved",
                      body: "This vast area (180,000 acres/73,000 hectares) ensures vital habitats will be here for future generations.",
                    },
                  ].map((item, index) => (
                    <div
                      key={`impact-by-numbers-${index}`}
                      className={cn(
                        "text-[#f5f0e6] bg-transparent border-primary flex flex-col",
                        "border-[5px] p-[15px] gap-[10px]",
                        "md:p-[20px] md:gap-[15px] md:border-[10px]"
                      )}
                    >
                      <h2
                        className={cn(
                          "font-sans font-bold",
                          "text-[40px] leading-[45px] tracking-[3%]",
                          "md:text-[60px] md:leading-[70px] md:tracking-[3%]"
                        )}
                      >
                        {item.key}
                      </h2>
                      <p
                        className={cn(
                          "font-sans font-semibold",
                          "text-[16px] leading-[20px] tracking-[0%]",
                          "md:text-[30px] md:leading-[35px] md:tracking-[3%]"
                        )}
                      >
                        {item.title}
                      </p>
                      <p
                        className={cn(
                          "font-sans font-light",
                          "text-[14px] leading-[18px] tracking-[0%]",
                          "md:text-[20px] md:leading-[25px] md:tracking-[3%]"
                        )}
                      >
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
                {/* <div className={cn("", "", "")}>
                  <Button
                    asChild
                    variant="primary"
                    className="rounded-none font-sans font-black text-[20px] leading-[50px] uppercase"
                  >
                    <Link href="/impact-reports">VIEW IMPACT REPORTS</Link>
                  </Button>
                </div> */}
              </div>
            </div>
          </div>
        </>
        <>
          <div className="bg-[url('/images/home/bg/topo.svg')] bg-cover bg-top bg-no-repeat">
            <div className="relative z-[1] container px-[30px] md:mx-auto md:pb-[120px]">
              <section className="flex flex-col pt-16 font-sans gap-y-6 md:gap-y-10">
                <div
                  className={cn(
                    "grid gap-y-9",
                    "px-[20px]",
                    "md:grid-cols-2 md:px-[100px] md:gap-x-16 md:items-center"
                  )}
                >
                  <div
                    className={cn(
                      "grid grid-cols-2 grid-rows-3",
                      "gap-[9px]",
                      "md:order-1 md:gap-[24px]"
                    )}
                  >
                    <picture className="col-start-1 row-span-3 self-stretch flex items-stretch">
                      <source
                        type="image/avif"
                        srcSet={[
                          "/images/about-us/3/avif/640.avif 640w",
                          "/images/about-us/3/avif/1280.avif 1280w",
                          "/images/about-us/3/avif/1920.avif 1920w",
                          "/images/about-us/3/avif/2560.avif 2560w",
                          "/images/about-us/3/avif/3840.avif 3840w",
                        ].join(",")}
                      />
                      <source
                        type="image/webp"
                        srcSet={[
                          "/images/about-us/3/webp/640.webp 640w",
                          "/images/about-us/3/webp/1280.webp 1280w",
                          "/images/about-us/3/webp/1920.webp 1920w",
                          "/images/about-us/3/webp/2560.webp 2560w",
                          "/images/about-us/3/webp/3840.webp 3840w",
                        ].join(",")}
                      />
                      <img
                        alt="image-about-us"
                        className={cn(
                          "border-[5px] border-terciary aspect-video shadow-md flex-1 object-cover",
                          "md:border-[10px]"
                        )}
                      />
                    </picture>
                    <picture className="col-start-2 row-start-1 self-stretch flex items-stretch">
                      <source
                        type="image/avif"
                        srcSet={[
                          "/images/about-us/1/avif/640.avif 640w",
                          "/images/about-us/1/avif/1280.avif 1280w",
                          "/images/about-us/1/avif/1920.avif 1920w",
                          "/images/about-us/1/avif/2560.avif 2560w",
                          "/images/about-us/1/avif/3840.avif 3840w",
                        ].join(",")}
                      />
                      <source
                        type="image/webp"
                        srcSet={[
                          "/images/about-us/1/webp/640.webp 640w",
                          "/images/about-us/1/webp/1280.webp 1280w",
                          "/images/about-us/1/webp/1920.webp 1920w",
                          "/images/about-us/1/webp/2560.webp 2560w",
                          "/images/about-us/1/webp/3840.webp 3840w",
                        ].join(",")}
                      />
                      <img
                        alt="image-about-us"
                        className={cn(
                          "border-[5px] border-primary aspect-video shadow-md flex-1 object-cover",
                          "md:border-[10px]"
                        )}
                      />
                    </picture>
                    <picture className="col-start-2 row-start-2 row-span-2 self-stretch flex items-stretch">
                      <source
                        type="image/avif"
                        srcSet={[
                          "/images/about-us/4/avif/640.avif 640w",
                          "/images/about-us/4/avif/1280.avif 1280w",
                          "/images/about-us/4/avif/1920.avif 1920w",
                          "/images/about-us/4/avif/2560.avif 2560w",
                          "/images/about-us/4/avif/3840.avif 3840w",
                        ].join(",")}
                      />
                      <source
                        type="image/webp"
                        srcSet={[
                          "/images/about-us/4/webp/640.webp 640w",
                          "/images/about-us/4/webp/1280.webp 1280w",
                          "/images/about-us/4/webp/1920.webp 1920w",
                          "/images/about-us/4/webp/2560.webp 2560w",
                          "/images/about-us/4/webp/3840.webp 3840w",
                        ].join(",")}
                      />
                      <img
                        alt="image-about-us"
                        className={cn(
                          "border-[5px] border-secondary aspect-video shadow-md flex-1 object-cover",
                          "md:border-[10px]"
                        )}
                      />
                    </picture>
                  </div>
                  <div className="flex flex-col justify-center items-start flex-1 gap-y-2 md:gap-y-2.5 md:py-[60px]">
                    <h3 className="font-bold text-[25px] leading-[30px] tracking-[2%] md:text-[40px] md:leading-[50px] md:tracking-[3%] uppercase">
                      WHAT MAKES US DIFFERENT
                    </h3>
                    <p className="font-semibold text-[18px] leading-[22px] tracking-normal md:text-[25px] md:leading-[30px]">
                      Our leaders, our focus, and our methodology.
                    </p>
                    <p className="font-light text-[18px] leading-[22px] tracking-normal md:text-[25px] md:leading-[30px]">
                      We are the only charitable nature organization in BC led
                      by top scientists and business people with the priority of
                      buying land to conserve and care for vulnerable and
                      at-risk species—and we use a unique science-based method
                      of evaluating the ecological significance of land to do
                      it.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </>
      </div>
      <Footer />
    </>
  );
}
