// // import type { WhatWeDo, Campaigns, AreaLinks, Newsletter, SocialMedia } from "./strapi_interfaces"
// // import type { HomeWhatWeDo, HomeCampaigns } from "../../../ntbc-cms/types/generated/components"
// // import type { ApiHomeHome, ApiMenuMenu } from "../../../ntbc-cms/types/generated/contentTypes"
// // import qs from "qs"

// //http://localhost:1337/admin/content-manager/single-types/api::menu.menu
// // export const cms_endpoint = "http://localhost:1337"

// export const cms_endpoint = process.env.STRAPI_URL
// const cms_endpoint_api = `${cms_endpoint}/api`
// const token = process.env.STRAPI_API_TOKEN

// export async function getMenu() {
//     const populate = "populate[AreaLinks][populate]=*&populate[NewsletterLink][populate]=*&populate[social_medias][populate]=*";
//     const res = await fetch(`${cms_endpoint_api}/menu?${populate}`, {
//         headers: { Authorization: `Bearer ${token}` }
//     });

//     if (!res.ok) {
//         // This will activate the closest `error.js` Error Boundary
//         throw new Error('Failed to fetch data')
//     }

//     // const data: ApiMenuMenu["attributes"] = (await res.json()).data;

//     const data = (await res.json()).data;
//     const Newsletter: Newsletter = data.Newsletter
//     const AreaLinks: AreaLinks[] = data.AreaLinks
//     const SocialMedias: SocialMedia[] = data.social_medias
//     return { Newsletter, AreaLinks, SocialMedias }
// }

// export async function getHome() {
//     const populate = "populate[Hero][populate]=*&populate[WhatWeDo][populate]=*&populate[Campaigns][populate][Campaigns][populate]=*";
//     const res = await fetch(`${cms_endpoint_api}/home?${populate}`, {
//         headers: { Authorization: `Bearer ${token}` }
//     });
//     console.log(res)

//     if (!res.ok) {
//         // This will activate the closest `error.js` Error Boundary
//         throw new Error('Failed to fetch data')
//     }

//     const data = (await res.json()).data;
//     // const faker : HomeCampaigns["attributes"] = data.WhatWeDo
//     // faker.Campaigns
//     const WhatWeDo: WhatWeDo = data.WhatWeDo
//     const Campaigns: Campaigns = data.Campaigns
//     return { WhatWeDo, Campaigns }
// }


// export async function getFooter() {
//     const populate = "populate[Newsletter][populate]=*&populate[AreaLinks][populate]=*&populate[social_medias][populate]=*";
//     const res = await fetch(`${cms_endpoint_api}/footer?${populate}`, {
//         headers: { Authorization: `Bearer ${token}` }
//     });

//     if (!res.ok) {
//         // This will activate the closest `error.js` Error Boundary
//         console.log(res)
//         throw new Error('Failed to fetch data')
//     }

//     const data = (await res.json()).data;
//     const Newsletter: Newsletter = data.Newsletter
//     const AreaLinks: AreaLinks[] = data.AreaLinks
//     const SocialMedias: SocialMedia[] = data.social_medias
//     return { Newsletter, AreaLinks, SocialMedias }
// }

// export async function getPageHome() {
//     const menu = getMenu()
//     const home = getHome()
//     const footer = getFooter()

//     return { menu: await menu, footer: await footer, ...await home }
// }

