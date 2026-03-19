import {Campaigns} from "./_components/campaigns";
import {Footer} from "@/components/footer";
import {Hero} from "./_components/hero";
import {StayUpToDate} from "./_components/stay-up-to-date";
import {WhatWeDo} from "./_components/what-we-do";

export default async function Home() {
  const whatWeDoContent: {
    title: string;
    description: string;
    button: {text: string; href: string};
    protected: {heading: number; text: string};
    how2help: {title: string; body: string; href?: string}[];
  } = {
    title: "What we do",
    description:
      "We secure at-risk habitats to protect the 50,000+ plants and animals that call BC home.",
    button: {text: "Learn more", href: "/what-we-do"},
    protected: {
      heading: 180000,
      text: "acres protected",
    },
    how2help: [
      {
        title: "Donate",
        body: "Give today to help us protect BC's biodiversity forever.",
        // href: "/donation",
      },
      {
        title: "Partner",
        body: "Discover corporate giving, sponsorships, and employee engagement opportunities.",
        // href: "/corporate-partnerships",
      },
      {
        title: "Join our mission",
        body: "Find out how to get involved in one of our current projects.",
        // href: "/projects",
      },
    ],
  };

  const campaignsContent = {
    title: "Current Campaigns",
    descriptions: [
      "You can make a lasting impact in BC conservation.\nSupport our restoration work or help us acquire a tract of land we're currently fundraising to protect forever.",
    ],
    campaigns: [
      {
        title: "Wildfire Recovery Fund",
        body: "Wildfires take a costly toll on our conservation areas. Donate today to help us manage their destructive impact.",
        href: "/projects/wildlife-recovery-fund",
        image: "/images/projects/wildlife-recovery-fund/header/1",
      },
      {
        title: "Enhancing BC's Estuaries",
        body: "More than 80% of BC's coastal fish and wildlife, including Pacific salmon, depend on estuaries. Support us in sustaining these essential habitats.",
        href: "/projects/quennell-lake",
        image: "/images/projects/quennell-lake/header/1",
      },
    ],
  };

  return (
    <>
      <div>
        <Hero />
        <WhatWeDo content={whatWeDoContent} />
        <Campaigns content={campaignsContent} />
        <StayUpToDate />
      </div>
      <Footer />
    </>
  );
}
