import {cn} from "@/lib/utils";
import {Footer} from "@/components/footer";
import {Hero} from "@/components/hero";
import {CollapsibleCard} from "@/components/collapsible-card";
import {ContactForm} from "@/components/forms/contact";

export default async function page() {
  const termsContent = {
    title: "Terms and conditions",
    image: "/images/terms/hero.png",
    introduction: {
      heading: "The Nature Trust of BC Terms of Service",
      alt: "introduction-privacy-policy",
      image: "/images/terms/intro.png",
      text: "This was last modified on May 24, 2017.\n\nPlease read these terms completely before using www.naturetrust.bc.ca which is owned and operated by The Nature Trust of BC. This document is the legally binding terms and conditions attached to the use of the site at www.naturetrust.bc.ca.\n\nBy using or accessing the site in any way, viewing or browsing the site, or adding your own content to the site, you are agreeing to be bound by these terms.",
    },
    sections: [
      {
        title: "INTELLECTUAL PROPERTY",
        body: "The site and all of its original content are the sole property of The Nature Trust of BC and are, as such, fully protected by the appropriate international copyright and other intellectual property rights laws.",
        collapsibleBody: "",
      },
      {
        title: "LINKS TO OTHER WEBSITES",
        body: "Our site does contain a number of links to other websites and online resources that are not owned or controlled by The Nature Trust of BC.",
        collapsibleBody:
          "The Nature Trust of BC has no control over, and therefore cannot assume responsibility for, the content or general practices of any of these third party sites and/or services. Therefore, we strongly advise you to read the entire terms and conditions and privacy policy of any site that you visit as a result of following a link that is posted on our site.",
      },
      {
        title: "CHANGES TO THIS AGREEMENT",
        body: "The Nature Trust of BC reserves the right to modify these Terms of Service at any time. We do so by posting and drawing attention to the updated terms on the site. Your decision to continue to visit and make use of the site after such changes have been made constitutes your formal acceptance of the new Terms of Service.",
        collapsibleBody:
          "Therefore, we ask that you check and review these terms for such changes on an occasional basis. Should you not agree to any provision or any changes we make, we ask and advise that you do not use or continue to access The Nature Trust of BC site immediately.",
      },
    ],
    contactheader: "Contact Us",
  };

  return (
    <>
      <div>
        <div className="bg-no-repeat bg-cover bg-bottom bg-[url('/images/brown-lines.png')]">
          <Hero image={termsContent.image} title={termsContent.title} />
          <div
            className={cn(
              "grid container mx-auto",
              "gap-[40px] px-[20px] py-[60px]",
              "md:grid-cols-2 md:gap-[100px] md:p-[100px] md:items-center"
            )}
          >
            <picture
              className={cn(
                "border-white shadow",
                "border-[5px]",
                "md:border-[10px] md:order-2"
              )}
            >
              <img
                src={termsContent.introduction.image}
                alt={termsContent.introduction.alt}
                className={cn(
                  "border-white shadow",
                  "border-[5px]",
                  "md:border-[10px] md:order-2"
                )}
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
                {termsContent.introduction.heading}
              </h3>
              <p
                className={cn(
                  "font-sans font-light whitespace-pre-line",
                  "text-[18px] leading-[22px] tracking-[0%]",
                  "md:text-[25px] md:leading-[30px] md:tracking-[0%]"
                )}
              >
                {termsContent.introduction.text}
              </p>
            </div>
          </div>
          <div
            className={cn(
              "flex flex-col container mx-auto",
              "gap-[57px] px-[20px] py-[60px]",
              "md:gap-[40px] md:p-[100px] md:pt-[0px] md:items-stretch"
            )}
          >
            {termsContent.sections.map(
              ({title, body, collapsibleBody}, index) => (
                <CollapsibleCard
                  key={index}
                  title={title}
                  body={body}
                  collapsibleBody={collapsibleBody}
                />
              )
            )}
          </div>
          <div
            className={cn(
              "flex flex-col container mx-auto",
              "gap-[57px] px-[20px] py-[60px]",
              "md:gap-[40px] md:p-[100px] md:pt-[0px] md:items-stretch"
            )}
          >
            <h2
              className={cn(
                "font-sans font-semibold capitalize",
                "text-[40px] leading-[45px] tracking-[0%]",
                "md:text-[75px] md:leading-[85px] md:text-center"
              )}
            >
              {termsContent.contactheader}
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
