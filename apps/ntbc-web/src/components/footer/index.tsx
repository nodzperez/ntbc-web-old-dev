"use client";
import {Button} from "@/components/ui/button";
// import {Input} from "@/components/ui/input";
import {Separator} from "@/components/ui/separator";
import {
  SiX,
  SiFacebook,
  SiLinkedin,
  SiInstagram,
  SiYoutube,
} from "react-icons/si";
import Link from "next/link";
import React from "react";
import {Links} from "./links";
import {cn} from "@/lib/utils";
// import {BlockRenderer} from "../block-renderer-client";
import {BlocksContent} from "@strapi/blocks-react-renderer";

export const Footer = () => {
  const content: {
    newsletter: {
      title: string;
      placeholder: string;
      signup_button: string;
      footing2: {
        text: string;
        toggle: {on: string; off: string};
        hidden: string;
      };
      footing: BlocksContent;
    };
    links: {
      // privacy: {
      //   text: string;
      //   href: string;
      // };
      // terms: {
      //   text: string;
      //   href: string;
      // };
      ourwork: {
        title: string;
        links: {
          text: string;
          href: string;
        }[];
      };
      ourorganization: {
        title: string;
        links: {
          text: string;
          href: string;
        }[];
      };
      connectwithus: {
        title: string;
        contacts: string[];
        address: string[];
        charitable: string;
      };
    };
    socials: {
      instagram: string;
      facebook: string;
      x: string;
      linkedin: string;
      youtube: string;
    };
    copyright: string;
    privacy: {
      text: string;
      href: string;
    };
    terms: {
      text: string;
      href: string;
    };
  } = {
    newsletter: {
      title: "Sign up to keep updated on NTBC",
      placeholder: "Your email address",
      signup_button: "SIGN UP",
      footing2: {
        text: "We acknowledge with humility the deep connection Indigenous communities have with the lands and waters now known as British Columbia. ",
        toggle: {on: "Read more", off: "Read less"},
        hidden:
          " Together, we embark on a conservation journey dedicated to the care taking and protection of these areas, while honoring and respecting the spiritual, cultural, and ancestral wisdom that Indigenous peoples hold. Acknowledging our journey of continuous improvement, we are dedicated to developing meaningful and lasting relationships with Indigenous peoples and communities by listening, learning, and evolving to ensure our work incorporates and reflects the enduring knowledge and heritage uniquely held by Indigenous peoples. ",
      },
      footing: [
        {
          type: "paragraph",
          children: [
            {
              type: "text",
              text: "We acknowledge with humility the deep connection Indigenous communities have with the lands and waters now known as British Columbia. ",
            },
            {
              type: "link",
              children: [
                {
                  type: "text",
                  text: "Read more",
                },
              ],
              url: "#",
            },
          ],
        },
      ],
    },
    links: {
      ourwork: {
        title: "Our work",
        links: [
          {text: "Sublink here", href: "#"},
          {text: "Sublink here", href: "#"},
          {text: "Sublink here", href: "#"},
        ],
      },
      ourorganization: {
        title: "Our organization",
        links: [
          {text: "Sublink here", href: "#"},
          {text: "Sublink here", href: "#"},
          {text: "Sublink here", href: "#"},
        ],
      },
      connectwithus: {
        title: "Connect with us",
        contacts: [
          "T 604-924-9771",
          "TF 1-866-288-7878",
          "E info@naturetrust.bc.ca",
        ],
        address: ["500 - 888 Dunsmuir Street", "Vancouver BC V6C 3K4"],
        charitable: "Charitable #10808 9863 RR0001",
      },
    },
    socials: {
      instagram: "https://www.instagram.com/naturetrustbc/",
      facebook: "https://www.facebook.com/NatureTrustofBC/",
      x: "https://x.com/NatureTrustofBC",
      linkedin:
        "https://ca.linkedin.com/company/the-nature-trust-of-british-columbia",
      youtube: "https://www.youtube.com/user/TheNatureTrust1",
    },
    copyright: "© 2025 NTBC. All rights reserved.",
    privacy: {text: "Privacy Policy", href: "/privacy"},
    terms: {text: "Terms and Conditions", href: "/terms"},
  };

  const [showMore, setShowMore] = React.useState(false);

  const toggleShowMore = () => {
    setShowMore((showMore) => !showMore);
  };

  return (
    <footer
      className={cn(
        "relative bg-black text-[#f5f0e6] font-sans -mt-1",
        "before:pointer-events-none before:bg-[url('/images/footer/whitelines.svg')] before:bg-cover before:absolute before:w-full before:h-full before:inset-0 before:opacity-30"
      )}
    >
      <div className="relative container mx-auto flex flex-col px-8 py-3.5 gap-y-7">
        <div className="flex flex-col lg:flex-row lg:gap-x-3 gap-y-2 mt-6 justify-between">
          <div className="lg:max-w-lg flex flex-col gap-y-7">
            {/* <div className="flex flex-col gap-y-3.5">
              <h1 className="font-semibold text-lg lg:text-2xl">
                {content.newsletter.title}
              </h1>
              <div className="relative">
                <Input
                  type="email"
                  placeholder={content.newsletter.placeholder}
                  className="pr-[90px] rounded-none bg-white text-black"
                />
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  className="text-[12px] h-[26px] w-20 font-bold absolute right-[5px] top-[5px] px-3 py-1 rounded-none m-px"
                >
                  {content.newsletter.signup_button}
                </Button>
              </div>
            </div> */}
            {/* <BlockRenderer
              className="text-[14px] lg:text-lg leading-4 lg:leading-[36px] font-light"
              content={content.newsletter.footing}
            /> */}
            <div className="inline text-[14px] lg:text-lg leading-4 lg:leading-6 font-light">
              {content.newsletter.footing2.text}
              {showMore && content.newsletter.footing2.hidden}
              <Button
                variant="link"
                className="p-0 h-auto font-light text-inherit text-[14px] lg:text-lg leading-4 lg:leading-6 underline"
                onClick={toggleShowMore}
              >
                {showMore
                  ? content.newsletter.footing2.toggle.off
                  : content.newsletter.footing2.toggle.on}
              </Button>
            </div>
            {/* {}{" "}
              <Button
                variant="link"
                asChild
                className="p-0 font-light text-inherit text-[14px] lg:text-lg leading-4 lg:leading-6 underline"
              >
                <Link href={content.newsletter.readmore.href}>
                  {content.newsletter.readmore.text}
                </Link>
              </Button> */}
          </div>
          <div className="flex flex-col gap-y-2.5">
            <div className="flex flex-col gap-y-[30px] lg:gap-y-[40px] items-stretch">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-[15px] lg:gap-y-0 gap-x-3 lg:flex lg:flex-row">
                <Links content={content.links} />
              </div>
              <div className="grid grid-cols-5 gap-3.5 px-[16px] items-center justify-items-center lg:self-stretch">
                {[
                  {
                    icon: SiInstagram,
                    href: "https://www.instagram.com/naturetrustbc/",
                  },
                  {
                    icon: SiFacebook,
                    href: "https://www.facebook.com/NatureTrustofBC/",
                  },
                  {icon: SiX, href: "https://x.com/NatureTrustofBC"},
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
                    <Link target="_blank" href={href} rel="noopener noreferrer">
                      <Icon className="size-4" />
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Separator className="bg-primary !h-0.5" />
        <div className="flex flex-col lg:flex-row items-center">
          <div className="flex flex-row justify-evenly items-center lg:order-1">
            <Button
              asChild
              variant="link"
              size="sm"
              className="text-[#f5f0e6] font-light"
            >
              <Link href={content.privacy.href}>{content.privacy.text}</Link>
            </Button>
            <Button
              asChild
              variant="link"
              size="sm"
              className="text-[#f5f0e6] font-light"
            >
              <Link href={content.terms.href}>{content.terms.text}</Link>
            </Button>
          </div>
          <h3 className="text-[10px] lg:text-base leading-6 tracking-tighter lg:flex-1">
            {content.copyright}
          </h3>
        </div>
      </div>
    </footer>
  );
};
