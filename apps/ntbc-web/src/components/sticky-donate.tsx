"use client";

import {Button} from "./ui/button";
// import {
//   ResponsiveDialog,
//   ResponsiveDialogClose,
//   ResponsiveDialogContent,
//   ResponsiveDialogFooter,
//   ResponsiveDialogHeader,
//   ResponsiveDialogTitle,
//   ResponsiveDialogTrigger,
// } from "./responsive-dialog";
import {cn} from "@/lib/utils";
// import Link from "next/link";

/// // eslint-disable-next-line @typescript-eslint/no-explicit-any
// declare const BBDonorFormLoader: any;

// const envId = "p-IbyUxe_02UCBxx8N5GZ4vQ";
// const formId = "f1ceeb0c-5b33-4ddd-8f24-9a2eb6a44bed";
// //          "e4ccaf71-8fd8-4c76-ab6c-63711af8c52d"

export const StickyDonate = ({showDonate}: {showDonate?: boolean}) => {
  const button = "DONATE NOW";

  // const formId = "blackbaud-donation-form_e4ccaf71-8fd8-4c76-ab6c-63711af8c52d";
  // const LoadBBDonorForm = () => {
  //   BBDonorFormLoader.newBlackbaudDonationFormZoned(
  //     "renxt",
  //     envId,
  //     formId,
  //     "can"
  //   );
  // };

  // const waitforit = () => {
  //   setTimeout(() => LoadBBDonorForm());
  // };

  return (
    <>
      {showDonate && (
        <Button
          variant="primary"
          className={cn(
            "rounded-none pointer-events-auto font-sans font-black uppercase h-auto",
            "relative py-[7px] text-[13px] leading-normal tracking-[0%]",
            "md:py-[14px] md:px-[20px] md:text-[25px] md:tracking-[3%] md:rotate-90 md:absolute md:top-[calc(100vh-142px-69px)] md:-right-[48px]"
          )}
          asChild
        >
          <a href="?bbFormId=f1ceeb0c-5b33-4ddd-8f24-9a2eb6a44bed">{button}</a>
        </Button>
      )}

      {/* <ResponsiveDialog>
        <ResponsiveDialogTrigger asChild>
          <Button
            variant="primary"
            className={cn(
              "rounded-none pointer-events-auto font-sans font-black uppercase h-auto",
              "relative py-[7px] text-[13px] leading-normal tracking-[0%]",
              "md:py-[14px] md:px-[20px] md:text-[25px] md:tracking-[3%] md:rotate-90 md:absolute md:top-[75vh] md:-left-[100px]"
            )}
            onClick={() => waitforit()}
          >
            {button}
          </Button>
        </ResponsiveDialogTrigger>
        <ResponsiveDialogContent className="" showCloseButton={false}>
          <ResponsiveDialogHeader>
            <ResponsiveDialogTitle className="text-[#f5f0e6]"></ResponsiveDialogTitle>
          </ResponsiveDialogHeader>
          <div className="overflow-auto mx-2 my-2">
            <div id={`blackbaud-donation-form_${formId}`}></div>
          </div>
          <ResponsiveDialogFooter>
            <ResponsiveDialogClose asChild>
              <Button variant="secondary">Close</Button>
            </ResponsiveDialogClose>
          </ResponsiveDialogFooter>
        </ResponsiveDialogContent>
      </ResponsiveDialog> */}
    </>
  );
};
