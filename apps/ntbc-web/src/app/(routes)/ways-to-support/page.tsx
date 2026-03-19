import {cn} from "@/lib/utils";
import {Footer} from "@/components/footer";
import {Hero} from "@/components/hero";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {DonationForm} from "@/components/forms/donation-form";

const waysToSupportTabs = [
  {
    key: "give-today",
    value: "Give Today",
    content: {
      image: "/images/ways-to-support/tabs/1",
      title: "Ways to Give Today",
      children: [
        {label: "Donate by Cheque, Phone, Bank Transfer", content: ""},
        {label: "Give to a Specific Project", content: ""},
        {label: "Become a Monthly Donor", content: ""},
        {label: "Donate in Memory or Tribute", content: ""},
        {label: "Give US Dollars", content: ""},
        {label: "Donate DAFs, Securities, Crypto", content: ""},
      ],
    },
  },
  {
    key: "legacy-n-future-gifts",
    value: "Legacy and Future Gifts",
    content: {
      image: "/images/ways-to-support/tabs/2",
      title: "Ways to leave a gift",
      children: [
        {label: "Leave a Gift in Your Will", content: ""},
        {label: "Donate Your Life Insurance", content: ""},
        {label: "Give Flow-through Shares", content: ""},
        {label: "Donate Land or Real Estate", content: ""},
      ],
    },
  },
  {
    key: "corporate-giving",
    value: "Corporate Giving",
    content: {
      image: "/images/ways-to-support/tabs/3",
      title: "Become a Corporate Partner",
      children: [
        {label: "Strategic Giving", content: ""},
        {label: "Sponsorship", content: ""},
        {label: "Cause Marketing", content: ""},
        {label: "Employee Engagement and Giving", content: ""},
      ],
    },
  },
  {
    key: "fundraising",
    value: "Fundraising",
    content: {
      image: "/images/ways-to-support/tabs/4",
      title: "Ways to Get Involved",
      children: [{label: "Fundraising", content: ""}],
    },
  },
];

export default async function Page() {
  return (
    <>
      <div className="bg-no-repeat bg-cover bg-bottom">
        <Hero
          image={"/images/ways-to-support/header/1/webp/1920.webp"}
          title={"WAYS TO SUPPORT"}
        />
        <>
          <div className="bg-cover bg-top bg-no-repeat">
            <div
              className={cn(
                "bg-cover bg-[top_150px_center] md:bg-top bg-no-repeat",
                "mt-[0px] pt-[0px]",
                "md:-mt-[350px] md:pt-[400px]",
                "relative before:bg-gradient-to-b before:via-transparent before:to-black  before:absolute before:inset-0 before:z-1",
                "bg-[url('/images/ways-to-support/bg/1/webp/1920.webp')]",
                "lg:bg-[url('/images/ways-to-support/bg/1/webp/2560.webp')]",
                "xl:bg-[url('/images/ways-to-support/bg/1/webp/3840.webp')]"
              )}
            >
              <div
                className={cn("relative z-10 container px-[30px] md:mx-auto")}
              >
                <section className="md:text-[#F5F0E6] flex flex-col pt-16 font-sans gap-y-6 md:gap-y-10">
                  <div
                    className={cn(
                      "grid gap-y-9",
                      "px-[20px] mb-[100px]",
                      "lg:grid-cols-2 md:px-[100px] md:gap-x-16 md:items-center"
                    )}
                  >
                    <div className="flex flex-col justify-center items-start flex-1 gap-y-2 md:gap-y-2.5 md:py-[60px]">
                      <h2 className="font-semibold text-[14px] leading-[18px] tracking-[0%] md:text-[45px] md:leading-[55px] md:tracking-[3%] uppercase">
                        We can’t protect BC’s irreplaceable habitats for
                        vulnerable and at-risk species without you.
                      </h2>
                      <p className="font-semibold text-[18px] leading-[22px] tracking-normal md:text-[25px] md:leading-[35px]">
                        Our work relies on the generous support of donors like
                        you. When you contribute to our mission of conserving
                        BC’s wild spaces for plants and animals, you’re ensuring
                        they’ll survive and thrive for future generations.
                      </p>
                    </div>
                    <div className="self-stretch flex items-stretch bg-white">
                      <DonationForm />
                    </div>
                  </div>
                </section>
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
                  OTHER WAYS TO SUPPORT US
                </h2>
                <div
                  className={cn(
                    "flex flex-col flex-1 self-stretch",
                    "gap-[16px]",
                    "md:gap-[20px]"
                  )}
                >
                  <Accordion
                    type="single"
                    collapsible
                    className="flex flex-col gap-y-[6px] lg:hidden"
                  >
                    {waysToSupportTabs.map((tab, idx) => (
                      <AccordionItem
                        key={`accordion-${tab.key}`}
                        value={`accordion-item-${idx}`}
                        className="border-0"
                      >
                        <AccordionTrigger className="rounded-none px-[10px] bg-terciary text-[#f5f0e6] font-sans font-bold">
                          {tab.value}
                        </AccordionTrigger>
                        <AccordionContent className="bg-transparent border-terciary border-[5px] border-t-0 p-[10px]">
                          <Accordion
                            type="single"
                            collapsible
                            className="flex flex-col gap-[8px]"
                          >
                            {tab.content.children.map((item, index) => (
                              <AccordionItem
                                key={`${tab.key}-item-${index}`}
                                value={`item-${index}`}
                                className="border-0"
                              >
                                <AccordionTrigger className="rounded-none px-[10px] bg-terciary text-[#f5f0e6] font-sans font-bold">
                                  {item.label}
                                </AccordionTrigger>
                                <AccordionContent className="bg-background border-terciary border-[5px] border-t-0 p-[10px]">
                                  {item.content}
                                </AccordionContent>
                              </AccordionItem>
                            ))}
                          </Accordion>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                  <Tabs
                    defaultValue="give-today"
                    className="hidden flex-1 lg:flex md:items-stretch md:gap-[16px]"
                  >
                    <TabsList className="self-center bg-transparent gap-[16px] flex flex-row h-[79px] w-auto">
                      {waysToSupportTabs.map((tab) => (
                        <TabsTrigger
                          key={tab.key}
                          value={tab.key}
                          className="bg-[#2F2F2F] data-[state=active]:bg-terciary dark:data-[state=active]:text-[#f5f0e6] text-[#f5f0e6] font-sans font-black text-[20px] leading-[20px] uppercase rounded-none !text-wrap break-words px-[30px]"
                        >
                          {tab.value}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                    {waysToSupportTabs.map((tab) => (
                      <TabsContent
                        key={tab.key}
                        value={tab.key}
                        className={cn(
                          "flex-1 flex border-terciary",
                          "border-[5px] p-[10px] gap-[30px]",
                          "md:border-[10px]"
                        )}
                      >
                        <picture className="self-stretch flex items-stretch">
                          <source
                            type="image/avif"
                            srcSet={[
                              "/avif/640.avif 640w",
                              "/avif/1280.avif 1280w",
                              "/avif/1920.avif 1920w",
                              "/avif/2560.avif 2560w",
                              "/avif/3840.avif 3840w",
                            ]
                              .map((src) => `${tab.content.image}${src}`)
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
                              .map((src) => `${tab.content.image}${src}`)
                              .join(",")}
                          />
                          <img
                            alt="image-about-us"
                            className="max-w-sm flex-1 object-cover"
                          />
                        </picture>
                        <div className={cn("flex flex-col flex-1", "", "")}>
                          <h3
                            className={cn(
                              "font-sans font-bold text-[#f5f0e6] drop-shadow uppercase",
                              "text-start text-[20px] leading-[30px] tracking-[3%]",
                              "md:text-center md:text-[30px] md:leading-[70px] md:tracking-[3%] md:max-w-5xl"
                            )}
                          >
                            {tab.content.title}
                          </h3>
                          <Accordion
                            type="single"
                            collapsible
                            className="flex flex-col gap-[8px]"
                          >
                            {tab.content.children.map((item, index) => (
                              <AccordionItem
                                key={`${tab.key}-item-${index}`}
                                value={`item-${index}`}
                                className="border-0"
                              >
                                <AccordionTrigger className="rounded-none px-[10px] bg-terciary text-[#f5f0e6] font-sans font-bold">
                                  {item.label}
                                </AccordionTrigger>
                                <AccordionContent className="bg-background border-terciary border-[5px] border-t-0 p-[10px]">
                                  {item.content}
                                </AccordionContent>
                              </AccordionItem>
                            ))}
                          </Accordion>
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </>
      </div>
      <Footer />
    </>
  );
}
