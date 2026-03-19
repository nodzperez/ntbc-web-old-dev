"use client";

import dynamic from "next/dynamic";

// const OurWork = dynamic(() => import("./our-work"), {
//   ssr: false,
// });
// const OurOrganization = dynamic(() => import("./our-organization"), {
//   ssr: false,
// });
const ConnectWithUs = dynamic(() => import("./connect-with-us"), {
  ssr: false,
});

export const Links = ({
  content,
}: {
  content: {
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
}) => (
  <>
    {/* <OurWork content={content.ourwork} />
    <OurOrganization content={content.ourorganization} /> */}
    <ConnectWithUs content={content.connectwithus} />
  </>
);
