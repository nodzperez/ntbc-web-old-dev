// // import { BaseStrapiModel } from "@ibrahimbayer/strapi-http-toolkit"
// import type { HomeWhatWeDo, HomeCounter } from "../../../ntbc-cms/types/generated/components"
// import type { ApiHomeHome, ApiMenuMenu } from "../../../ntbc-cms/types/generated/contentTypes"

// //#region BASE TYPES

// interface LinkButton {
//     Text: string;
//     Url: string;
// }

// interface Link {
//     Text: string;
//     Url: string;
// }

// interface Campaign {
//     Title: string;
//     Copy: string;
//     ImageVideo: ImageVideo;
//     LearnMore: LinkButton;
// }

// interface baseMedia {
//     ext: string;
//     url: string;
//     hash: string;
//     mime: string;
//     name: string;
//     path: null;
//     size: number;
//     width: number;
//     height: number;
//     sizeInBytes: number;
// }

// interface ImageVideo {
//     id: number;
//     documentId: string;
//     name: string;
//     alternativeText: null;
//     caption: null;
//     width: number;
//     height: number;
//     formats: {
//         small: baseMedia;
//         thumbnail: baseMedia;
//     };
//     hash: string;
//     ext: string;
//     mime: string;
//     size: number;
//     url: string;
//     previewUrl: null;
//     provider: string;
//     provider_metadata: null;
//     createdAt: string;
//     updatedAt: string;
//     publishedAt: string;
// }

// interface HowYouCanHelpSection {
//     Heading: string;
//     Copy: string;
// }

// interface AreaLinks {
//     PageLink: Link;
//     SubLinks: Link[];
// }

// interface SocialMedia {
//     Name: string;
//     Url: string;
// }

// interface Newsletter {
//     Title: string;
//     Copy: string;
//     SignUp: string;
// }
// //#endregion

// interface Menu {
//     AreaLinks: AreaLinks[];
//     NewsletterLink?: Link;
//     SocialMedias: SocialMedia[];
// }

// interface WhatWeDo {
//     IntroStatement: string;
//     Heading: string;
//     Copy: string;
//     Background: ImageVideo;
//     Counter: {
//         Number: string;
//         Text?: string;
//     };
//     HowYouCanHelpSection: HowYouCanHelpSection[];
//     ImageVideo: ImageVideo;
//     LinkButton: {
//         Text: string;
//         Url: string;
//     };
// }

// interface Campaigns {
//     Title: string;
//     Copy: string;
//     Campaigns: Campaign[];
// }

// interface Footer {
//     Newsletter: Newsletter;
//     AreaLinks: AreaLinks[];
//     SocialMedias: SocialMedia[];
// }
