"use server";

import { BlocksContent } from "@strapi/blocks-react-renderer";

const quennellLake: BlocksContent = [
    {
        type: "paragraph",
        children: [
            {
                type: "text",
                text: "Threatened species like the great blue heron, barn swallow, horned grebe, and evening grosbeak call this forest home. The Coastal-Douglas-fir moist maritime (CDFmm) forest is ",
            },
            {
                type: "text",
                text: "one of BC’s most at-risk habitats",
                bold: true,
            },
            {
                type: "text",
                text: ". Only 11.6% is protected. Donate now to conserve the one at Quennell Lake forever.",
            }
        ],
    },
];
const wildlifeRecoveryFund: BlocksContent = [
    {
        type: "paragraph",
        children: [
            {
                type: "text",
                text: "This past year, British Columbia experienced a particular severe wildfire season with devastating impacts on people, infrastructure, landscapes, and wildlife too.\n\nBC Wildfire Service statistics report wildfires burned more than 28,000 square kilometres of land in 2023. These wildfires presented our team with an ever- changing situation, wherein our staff on- the - ground are tasked with constantly managing the impacts of these fires on our conservation areas across the province.\n\nWildfire season is costly.It brings many additional and unanticipated expenses, including increased labour costs, signage replacement, fence replacement to protect highly sensitive habitats, equipment replacement, post- fire invasive species management and native plant re-seeding.",
            },
        ],
    },
];

const project = {
    "quennell-lake": {
        image: "/images/projects/quennell-lake/header/1",
        projectName: "Quennell Lake MapleCross Forest",
        local: "Nanaimo, BC",
        rea: "55",
        why: {
            image: "/images/projects/quennell-lake/why/1",
            text: quennellLake,
        },
        content: [
            {
                image: "/images/projects/quennell-lake/1",
                caption: {
                    title: "It’s Vital Habitat",
                    text: "Quennell Lake’s forest is a critical habitat in North America for migratory birds. It’s part of the North American Waterfowl Management Plan and the Pacific Birds Habitat Joint Venture program. Birders have recorded 167 species here.",
                },
                watermark: false,
            },
            {
                image: "/images/projects/quennell-lake/2",
                caption: {
                    title: "It’s Home to Rare Ecosystems",
                    text: "Coastal-Douglas-fir moist maritime (CDFmm) forests are some BC’s rarest ecological communities. The one at Quennell Lake may be home to three globally imperilled ecosystems.",
                },
                watermark: false,
            },
            [
                {
                    image: "/images/projects/quennell-lake/3",
                    caption: {
                        title: "It Builds Climate Change Resilience",
                        text: "As old CDFmm forests like MapleCross take in carbon dioxide from the atmosphere, they store enormous amounts of carbon—more than tropical or boreal forests. They’re key to reducing the impacts of climate change.",
                    },
                    watermark: false,
                },
                {
                    image: "/images/projects/quennell-lake/4",
                    caption: {
                        title: "It Stores Water",
                        text: "Old CDFmm forests like MapleCross store and maintain water in the environment, playing a critical role in building the watershed’s resilience against climate change. Their capacity to hold water is so high they’re a natural fire break.",
                    },
                    watermark: false,
                },
            ],
            {
                image: "/images/projects/quennell-lake/5",
                watermark: true,
            },
            {
                bg: "terciary",
                title: "Conservation Legacy",
                content: "One family has cared for this special place for five generations. NTBC looks to honour their legacy of stewardship by protecting the land forever.\n\nDuring the first two phases of the project, we secured 144.8 acres(56.8 hectares) of the 281-acre habitat.The third and final phase, now underway, is the most ambitious yet.\n\nWe’re aiming to acquire 136.8 acres(55.4 hectares) more.Help us raise the remaining funds to conserve this essential habitat for migratory birds.",
                watermark: true,
            }
        ],
    },
    "wildlife-recovery-fund": {
        image: "/images/projects/wildlife-recovery-fund/header/1",
        projectName: "Wildfire Recovery Fund",
        local: "",
        why: {
            image: "/images/projects/wildlife-recovery-fund/why/1",
            text: wildlifeRecoveryFund,
        },
        content: [
            {
                image: "/images/projects/wildlife-recovery-fund/1",
                caption: {
                    title: "Wildfire impacts on Cherry Creek Conservation Area",
                    text: "On July 17, 2023, the St. Mary’s River fire ignited near Cranbrook within the Ktunaxa First Nation community of ʔaq’am, becoming one of BC’s most destructive wildfires of the season. Burning for nearly two weeks and consuming over 46 square kilometres, it destroyed seven homes, scorched forests, and threatened wildlife habitat before more than 230 BC Wildfire Service personnel, equipment, and aircraft brought it under control. The blaze also spread into The Nature Trust’s Cherry Creek Conservation Area, damaging 90 hectares and endangering bat habitat before being stopped just metres from critical structures.",
                },
                watermark: false,
            },
            {
                image: "/images/projects/wildlife-recovery-fund/2",
                caption: {
                    title: "Wildfire recovery is a forever commitment",
                    text: "The Nature Trust’s Land Management team, alongside government partners and neighbors, is working urgently to restore fire-damaged areas by replacing fences, removing danger trees, seeding roadsides, and preparing for aerial seeding before winter. As part of its mission to conserve BC’s ecologically significant lands, the organization now sees wildfire recovery as an essential and ongoing part of its long-term commitment amid the impacts of climate change.",
                },
                watermark: false,
            },
            {
                image: "/images/projects/wildlife-recovery-fund/3",
                watermark: true,
            },
            {
                bg: "primary",
                title: "Help Support Our Wildfire Recovery Efforts",
                content: "Donate today to our Wildfire Recovery Fund to help us manage our wildfire response and continue to protect vulnerable habitats on our conservation areas.\n\nBy donating, you’ll help us replace critical conservation equipment & fencing, and ensure that we can protect these sensitive ecosystem following these devastating wildfires.",
                watermark: true,
            }
        ],
    },
}

export type Project = {
    image: string;
    projectName: string;
    local: string;
    rea?: string;
    why: {
        image: string;
        text: BlocksContent;
    },
    content: ({ bg?: string, title?: string; content?: string; image?: string; caption?: { title: string; text: string; }; watermark: boolean; } | { bg?: string, title?: string; content?: string; image?: string; caption?: { title: string; text: string; }; watermark: boolean; }[])[];
}

export async function getProject(projectKey: string): Promise<Project | null> {
    return project[projectKey as keyof typeof project] || null;
}