// // import { Footer } from "./strapi_interfaces"
// import type { AreaLinks, Footer, Newsletter, SocialMedia } from "./strapi_interfaces"

// export function MockHome() {

//   const hero = {
//     bg_img: "/images/8f1fd9ae7382b2ce01135333c0acf274002ce4309a30c32d1c2623687d1f2b9e.jpg",
//     logo_img: "/images/NTBC_logo_BW_box_invert_rgb.png",
//     msg1: "LOREM IPSUM DOLOR SIT AMET…",
//     msg2: "CONSECTETUR ADIPISCING ELIT AENEAN",
//   }

//   const cta = {
//     title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
//     subtitle: "WHAT WE DO",
//     content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean accumsan massa blandit gravida varius. Nullam pretium orci id arcu condimentum vehicula.",
//     link: { text: "ABOUT US", href: "/About" },
//   }

//   const counter = {
//     quantity: "180,000+",
//     text: "ACRES PROTECTED"
//   }

//   return {
//     hero: hero,
//     footer: MockFooterOld(),
//     cta: cta,
//     counter: counter,
//     how2help: { data: 1 },
//     nodata: { data: 1 },
//   }
// }


// export const MockFooter = (): Footer => {
//   const Newsletter: Newsletter = { SignUp: "SIGNUP", Title: "Sign up to keep updated on NTBC", Copy: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean accumsan massa blandit gravida varius. Nullam pretium orci id arcu condimentum vehicula." };
//   const AreaLinks: AreaLinks[] = [
//     {
//       PageLink: { Text: "PAGE LINK 1", Url: "#" },
//       SubLinks: []
//     },
//     {
//       PageLink: { Text: "PAGE LINK 2", Url: "#" },
//       SubLinks: [{ Text: "Sublink 2.1", Url: "#" },]
//     },
//   ];
//   const SocialMedias: SocialMedia[] = [];

//   return { Newsletter, AreaLinks, SocialMedias }
// }

// const MockFooterOld = () => {

//   let _next = 0

//   const __link = () => {
//     return {
//       // text: "text",
//       text: "Sublink Here",
//       href: `href${++_next}`,
//     }
//   }

//   // const t1 = {
//   //   signUp: { heading: "heading", placeholder: "placeholder", btn_signup: "signup" },
//   //   links: [], //iPageLink[],
//   //   landStatement: "landStatement",
//   //   social: [], //iSocial[],
//   //   copyright: "copyright",
//   //   privacyPolicy: __link(),
//   //   termsAndConditions: __link(),
//   // }

//   const t2 = {
//     signUp: { heading: "Sign up to keep updated on NTBC", placeholder: "Your email address", btn_signup: "SIGN UP" },
//     links: [
//       {
//         text: "PAGE LINK", href: `href${++_next}`,
//         sub: [__link(), __link(), __link(), __link(),]
//       },
//       {
//         text: "PAGE LINK", href: `href${++_next}`,
//         sub: [__link(), __link(), __link(), __link(),]
//       },
//       {
//         text: "PAGE LINK", href: `href${++_next}`,
//         sub: [__link(), __link(), __link(), __link(),]
//       },
//       {
//         text: "PAGE LINK", href: `href${++_next}`,
//         sub: [__link(), __link(), __link(), __link(),]
//       },
//     ], //iPageLink[],
//     landStatement: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean accumsan massa blandit gravida varius. Nullam pretium orci id arcu condimentum vehicula.",
//     social: [
//       { icon: "icon", href: "href1" },
//       { icon: "icon", href: "href2" },
//       { icon: "icon", href: "href3" },
//     ], //iSocial[],
//     copyright: "© 2025 NTBC. All rights reserved.",
//     privacyPolicy: { text: "Privacy Policy", href: "/policy", },
//     termsAndConditions: { text: "Terms and Conditions", href: "/terms", },
//   }
//   // console.log(t2)
//   // console.log(t2.links[0].sub)
//   // console.log(t2.links[1].sub)
//   // console.log(t2.links[2].sub)
//   // console.log(t2.links[3].sub)
//   return t2;
// }
