import React from "react";
import {Footer} from "@/components/footer";
import {Hero} from "@/components/hero";
import {Main} from "./_components/main";
import {How} from "./_components/how";
import {Explore} from "./_components/explore";
import {Help} from "./_components/how-you-can-help";
import {BlocksContent} from "@strapi/blocks-react-renderer";

export default async function page() {
  const whatWeDoMainArea: {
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
  } = {
    main: {
      title:
        "We conserve land to protect BC's biodiversity for future generations.",
      body: "But not all land makes the grade for acquisition. We buy terrestrial habitats high in biodiversity and at the greatest risk of being lost.",
    },
    bccarousel: {
      title: "BC is...",
      items: [
        {
          title: "...A BIODIVERSITY HOTSPOT",
          body: "British Columbia has the most biodiversity of any province or territory in Canada. Varied and unique ecosystems thrive here.",
          image: "/images/what-we-do/1/1",
          alt: "mountains, forest, coastal area",
        },
        {
          title: "...HOME TO 50,000-70,000 SPECIES",
          body: "Many species in BC are at risk of extinction. Some, like the endangered Vancouver Island Marmot, aren’t found anywhere else in the world.",
          image: "/images/what-we-do/1/2",
          alt: "Vancouver Island Marmot, old growth tree",
        },
        {
          title: "...COMPOSED OF CRITICAL HABITATS",
          body: "Some, like temperate rain forests, are rapidly disappearing around the world. Others are found nowhere else in the world.",
          image: "/images/what-we-do/1/3",
          alt: "temperate rain forest and/or a unique BC ecosystem",
        },
      ],
    },
    protectbc: {
      title:
        "Protect BC's breathtaking landscapes and the abundance of flora, fauna, and fungi that call them home",
      cards: [
        {
          description:
            "Since 1971, we've secured more than 500 parcels of land.",
          image: {
            alt: "since-1971",
            src: "images/what-we-do/cards/1",
          },
        },
        {
          description:
            "Our land acquisitions have conserved 180,000 acres (73,000 hectares) of at-risk habitats like the xxxxxxx",
          image: {
            alt: "180000-acres",
            src: "images/what-we-do/cards/2",
          },
        },
        {
          description:
            "Our conservation mission aims to protect forever the 50,000+ species who call BC home, including the Vancouver Island marmot, as well as humans.",
          image: {
            alt: "50000-species",
            src: "images/what-we-do/cards/3",
          },
        },
      ],
    },
    managing: {
      title: "We Don't Stop at Acquiring Land",
      description:
        "Purchasing the land is just the first step. Then our work of managing and restoring land begins.",
      steps: [
        {
          image: "/images/what-we-do/steps/1",
          title: "SECURING LAND",
          body: "Many of our conservation areas are in valleys and coastal lowlands. Biodiversity research reveals an inordinate number of at risk species and ecosystems exist in these low-lying areas.",
        },
        {
          image: "/images/what-we-do/steps/2",
          title: "MANAGING & RESTORING LAND",
          body: "We maintain critical habitats for vulnerable species. NTBC employs regional land managers to address the day-to-day and long-term needs of our conservation areas.",
        },
        {
          image: "/images/what-we-do/steps/3",
          title: "PROTECTING LAND FOREVER",
          body: "We restore conservation lands to protect native flora and fauna. This includes removing invasive species, collecting and planting seeds of native flora, and monitoring native species to help their populations recover and thrive.",
        },
      ],
      help: {text: "How can you help", href: "#"},
      footing:
        "Everything we do protects at-risk habitats for future generations of plants, animals, and people to survive and thrive.",
    },
    zones: {
      title: "Conservation Zones",
      description: [
        {
          type: "paragraph",
          children: [
            {
              type: "text",
              text: "We focus on protecting land in four biogeoclimatic (BEC) zones developed for BC that ",
            },
            {
              type: "link",
              url: "http://www.biodiversitybc.org/assets/pressReleases/BBC_StatusReport_Web_final.pdf",
              children: [
                {
                  type: "text",
                  text: "research",
                },
              ],
            },
            {
              type: "text",
              text: " shows are areas of conservation concern:",
            },
          ],
        },
      ],
      map: {alt: "regional-map", src: "/images/what-we-do/map/1"},
      focus: [
        {name: "Coastal Douglas-fir", level: "Exceptional/high concern"},
        {name: "Interior Douglas-fir", level: "High concern"},
        {name: "Ponderosa Pine", level: "High concern"},
        {name: "Bunchgrass", level: "High/Medium concern"},
      ],
      why: {
        title: "Why are these BEC zones of conservation concern?",
        description:
          "They're home to both rare species and rare ecological communities threatened by ecological conversion and degradation.",
      },
    },
  };
  const exploreContent = {
    title: "Explore Our 500+ Conservation Areas",
    description:
      "Discover when each critical habitat was purchased or donated, the size of the area, the plants and animals protected, and our conservation partners.",
    button: {
      text: "View Our Conservation Map",
      href: "https://tntbc.maps.arcgis.com/apps/webappviewer/index.html?id=2d0f0c100a0147c49872e2b0bdfe5c50",
      target: "_blank",
    },
  };
  const howContent = {
    title: "How do we decide to purchase a parcel of land?",
    text: "We assess all potential acquisitions using a set of criteria designed to evaluate the ecological significance of the land. Our evaluation criteria include:",
    items: [
      "Species richness, including a variety of plants and animals",
      "Rareness of species and ecological communities, including a number of endangered or vulnerable plants, animals, and communities",
      "Adjacency to other conservation lands",
      "Whether the ecosystems found there are already protected elsewhere",
    ],
    button: {text: "Dive Deeper", href: "#"},
  };
  const helpContent: {
    title: string;
    cards: {
      title: string;
      description: string;
      image: {
        alt: string;
        src: string;
      };
      link: {
        text: string;
        href?: string;
      };
    }[];
  } = {
    title: "How You Can Help",
    cards: [
      {
        title: "DONATE",
        description:
          "Help us conserve BC's biodiversity forever with a donation today.",
        image: {
          alt: "donate",
          src: "images/what-we-do/cards/4",
        },
        link: {
          text: "Become a Partner",
          //href: "#"
        },
      },
      {
        title: "BECOME A PARTNER",
        description:
          "Achieve your sustainability goals by becoming our conservation partner.",
        image: {
          alt: "become-a-partner",
          src: "images/what-we-do/cards/5",
        },
        link: {
          text: "Join Our Mission",
          //href: "#"
        },
      },
      {
        title: "ATTEND OUR EVENTS",
        description:
          "Support our conservation work by coming out to our events.",
        image: {
          alt: "attend-our-events",
          src: "images/what-we-do/cards/6",
        },
        link: {
          text: "View all events",
          //href: "#"
        },
      },
    ],
  };

  return (
    <>
      <div>
        <Hero
          image="/images/what-we-do/header/1/webp/2560.webp"
          title="What we do"
        />
        <Main content={whatWeDoMainArea} />
        <How content={howContent} />
        <Explore content={exploreContent} />
        <Help content={helpContent} />
      </div>
      <Footer />
    </>
  );
}
