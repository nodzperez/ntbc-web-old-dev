"use client";

import React, {useEffect, useMemo, useRef, useState} from "react";
import Hls, {Events} from "hls.js";
import {motion, useScroll, useTransform} from "framer-motion";
import {Header} from "@/components/header";
import {Button} from "@/components/ui/button";
import {useIsMobile} from "@/hooks/use-is-mobile";
import {NTBCLogo} from "@/components/logos";
import {cn} from "@/lib/utils";
import Link from "next/link";

const sources = [
  "https://stream.mux.com/KAXb89G01yod00vH1yb02omlkiGBB00j1Zc6MKhbBQIbuBQ.m3u8",
];

export const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [doneScroll, setDone] = useState(false);

  const outerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null!);

  const isMobile = useIsMobile();

  const src = useMemo(() => sources[current], [current]);

  const {scrollYProgress} = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const S = (step: number) => step / 8;

  // Title headers: replicate show/hide windows
  const header1Opacity = useTransform(scrollYProgress, [0, S(1)], [1, 0]);
  const header2Opacity = useTransform(
    scrollYProgress,
    [S(1.7), S(2), S(3), S(3.3)],
    [0, 1, 1, 0]
  );
  const header3Opacity = useTransform(
    scrollYProgress,
    [S(3.7), S(4), S(5), S(5.3)],
    [0, 1, 1, 0]
  );

  // Logo fades out near "6"
  const logoOpacity = useTransform(scrollYProgress, [S(5.6), S(6)], [1, 0]);

  // Mask zoom (was 800% -> 25% desktop / 100% mobile at step ~6)
  const initialMask = "300%";
  const targetMask = isMobile ? "100%" : "25%";
  const maskSizeRaw = useTransform(
    scrollYProgress,
    [S(5.3), S(7)],
    [initialMask, targetMask]
  );

  // Boxes and CTA slide/fade in around step ~6
  const boxOpacity = useTransform(scrollYProgress, [S(6.7), S(7)], [0, 1]);
  const box1X = useTransform(scrollYProgress, [S(5.7), S(7)], [10, 0]);
  const box1Y = useTransform(scrollYProgress, [S(5.7), S(7)], [10, 0]);

  const box2X = useTransform(scrollYProgress, [S(5.7), S(7)], [-10, 0]);
  const box2Y = useTransform(scrollYProgress, [S(5.7), S(7)], [5, 0]);

  const box3X = useTransform(scrollYProgress, [S(5.7), S(7)], [10, 0]);
  const box3Y = useTransform(scrollYProgress, [S(5.7), S(7)], [-10, 0]);

  const ctaX = useTransform(scrollYProgress, [S(5.7), S(7)], [-15, 0]);
  const ctaY = useTransform(scrollYProgress, [S(5.7), S(7)], [-10, 0]);
  const ctaOpacity = boxOpacity;

  // Consider "done" when we reach the end of the section
  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setDone(v >= 0.999);
    });
    return () => unsub();
  }, [scrollYProgress]);

  // HLS video
  useEffect(() => {
    const hls = new Hls({debug: true});

    const error = (err: Events.ERROR) => {
      console.log(err);
    };
    const ended = () => {
      setCurrent((curr) => (curr + 1) % sources.length);
    };

    if (Hls.isSupported()) {
      hls.loadSource(src);
      hls.attachMedia(videoRef.current);
      hls.on(Hls.Events.ERROR, error);
      hls.on(Hls.Events.MEDIA_ENDED, ended);
    } else {
      console.log("HLS not supported");
    }

    return () => {
      if (Hls.isSupported()) {
        hls.off(Hls.Events.ERROR, error);
        hls.off(Hls.Events.MEDIA_ENDED, ended);
        hls.destroy();
      }
    };
  }, [src]);

  return (
    <>
      <Header showBackdrop={doneScroll} />

      {/* OUTER creates scroll length similar to "+=235%". 1 (viewport) + 1.35 extra ≈ 235% total */}
      <div ref={outerRef} className="relative h-[235vh] mt-[-86px]">
        {/* STICKY inner replaces ScrollTrigger pinning */}
        <div
          ref={stickyRef}
          className="sticky top-0 h-screen bg-[url('/images/paper.png')] bg-repeat"
        >
          <motion.div
            id="masked-area"
            className="flex h-screen  overflow-hidden w-full mask-center mask-contain mask-no-repeat mask-[url('/images/bcmap.svg')]"
            // set both maskSize & WebkitMaskSize for wider browser coverage
            style={
              {
                maskSize: maskSizeRaw as unknown as string,
                WebkitMaskSize: maskSizeRaw as unknown as string,
              } as React.CSSProperties
            }
          >
            <div className="flex-1 font-sans">
              <video
                ref={videoRef}
                className={cn("absolute -inset-2 w-full h-full object-cover")}
                poster="/images/home/thumbnail/webp/1920.webp"
                src={src}
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-black/50 pointer-events-none" />

              <section className="absolute inset-0 border-[5px] md:border-[10px] border-white grid grid-rows-2">
                <motion.div
                  // logo fade
                  style={{opacity: logoOpacity}}
                >
                  <NTBCLogo
                    id="logo"
                    className="w-32 md:w-60 mt-[7px] ml-[7px] md:ml-[87px] md:mt-[47px] fill-white"
                  />
                </motion.div>

                <div className="relative row-start-2 pl-[7px] md:pl-[87px] md:pr-[320px]">
                  <motion.h1
                    id="header-1"
                    className="absolute w-[300px] md:w-[calc(100vw-87px-320px)] top-0 text-white font-black text-[40px] leading-[40px] tracking-[0] md:text-[100px] md:leading-[100px] uppercase"
                    style={{opacity: header1Opacity}}
                  >
                    How do you conserve biodiversity?
                  </motion.h1>

                  <motion.h1
                    id="header-2"
                    className="absolute w-[300px] md:w-[calc(100vw-87px-320px)] top-0 text-white font-black text-[40px] leading-[40px] tracking-[0] md:text-[100px] md:leading-[100px] uppercase"
                    style={{opacity: header2Opacity}}
                  >
                    You buy the land to protect it forever.
                  </motion.h1>

                  <motion.h1
                    id="header-3"
                    className="absolute w-[300px] md:w-[calc(100vw-87px-320px)] top-0 text-white font-black text-[40px] leading-[40px] tracking-[0] md:text-[100px] md:leading-[100px] uppercase"
                    style={{opacity: header3Opacity}}
                  >
                    BC is irreplaceable.
                  </motion.h1>
                </div>
              </section>
            </div>
          </motion.div>

          {/* Foreground tiles + CTA (also pinned within sticky) */}
          <section className="absolute text-white top-0 left-0 right-0 h-screen flex flex-col items-center justify-center mt-12 md:mt-0 gap-y-8 md:gap-y-16">
            <motion.div
              id="box-1"
              className="h-[93px] border-2 border-white p-1 flex mr-15 md:mr-80 shadow-md"
              style={{
                opacity: boxOpacity,
                x: box1X,
                y: box1Y,
              }}
            >
              <div className="flex-1 bg-[#969696]/45 supports-[backdrop-filter]:bg-[#969696]/75 backdrop-blur items-center flex w-[227px]">
                <picture className="order-1">
                  <source
                    type="image/avif"
                    srcSet={[
                      "/avif/640.avif 640w",
                      "/avif/1280.avif 1280w",
                      "/avif/1920.avif 1920w",
                      "/avif/2560.avif 2560w",
                      "/avif/3840.avif 3840w",
                    ]
                      .map((src) => `/images/home/2${src}`)
                      .join(",")}
                  />
                  <source
                    type="image/webp"
                    srcSet={[
                      "/webp/640.webp 640w",
                      "/webp/1280.webp 1280w",
                      "/webp/1920.webp 1920w",
                      "/webp/2560.webp 2560w",
                      "/webp/3840.webp 3840w",
                    ]
                      .map((src) => `/images/home/2${src}`)
                      .join(",")}
                  />
                  <img
                    alt="protecting-habitats"
                    className="object-cover object-center aspect-square h-[80px] min-w-[80px] md:aspect-video"
                  />
                </picture>
                <div
                  className={cn(
                    "flex justify-center items-center px-2 order-2 font-sans font-black",
                    "text-[16px] leading-[20px]"
                  )}
                >
                  Protecting Habitats
                </div>
              </div>
            </motion.div>

            <motion.div
              id="box-2"
              className="w-[226px] border-2 border-white p-1 flex ml-15 md:ml-96 shadow-md"
              style={{
                opacity: boxOpacity,
                x: box2X,
                y: box2Y,
              }}
            >
              <div className="flex-1 bg-[#969696]/45 supports-[backdrop-filter]:bg-[#969696]/75 backdrop-blur items-center flex w-[227px]">
                <picture className="order-2">
                  <source
                    type="image/avif"
                    srcSet={[
                      "/avif/640.avif 640w",
                      "/avif/1280.avif 1280w",
                      "/avif/1920.avif 1920w",
                      "/avif/2560.avif 2560w",
                      "/avif/3840.avif 3840w",
                    ]
                      .map((src) => `/images/home/4${src}`)
                      .join(",")}
                  />
                  <source
                    type="image/webp"
                    srcSet={[
                      "/webp/640.webp 640w",
                      "/webp/1280.webp 1280w",
                      "/webp/1920.webp 1920w",
                      "/webp/2560.webp 2560w",
                      "/webp/3840.webp 3840w",
                    ]
                      .map((src) => `/images/home/4${src}`)
                      .join(",")}
                  />
                  <img
                    alt="conserving-forests"
                    className="object-cover object-center aspect-square h-[80px] min-w-[80px] md:aspect-video"
                  />
                </picture>
                <div
                  className={cn(
                    "flex justify-center items-center px-2 order-1 font-sans font-black",
                    "text-[16px] leading-[20px]"
                  )}
                >
                  Conserving Forests
                </div>
              </div>
            </motion.div>

            <motion.div
              id="box-3"
              className="w-[226px] border-2 border-white p-1 flex mr-10 md:mr-64 shadow-md"
              style={{
                opacity: boxOpacity,
                x: box3X,
                y: box3Y,
              }}
            >
              <div className="flex-1 bg-[#969696]/45 supports-[backdrop-filter]:bg-[#969696]/75 backdrop-blur items-center flex w-[227px]">
                <picture className="order-1">
                  <source
                    type="image/avif"
                    srcSet={[
                      "/avif/640.avif 640w",
                      "/avif/1280.avif 1280w",
                      "/avif/1920.avif 1920w",
                      "/avif/2560.avif 2560w",
                      "/avif/3840.avif 3840w",
                    ]
                      .map((src) => `/images/home/3${src}`)
                      .join(",")}
                  />
                  <source
                    type="image/webp"
                    srcSet={[
                      "/webp/640.webp 640w",
                      "/webp/1280.webp 1280w",
                      "/webp/1920.webp 1920w",
                      "/webp/2560.webp 2560w",
                      "/webp/3840.webp 3840w",
                    ]
                      .map((src) => `/images/home/3${src}`)
                      .join(",")}
                  />
                  <img
                    alt="restoring-ecosystems"
                    className="object-cover object-center aspect-square h-[80px] min-w-[80px] md:aspect-video"
                  />
                </picture>
                <div
                  className={cn(
                    "flex justify-center items-center px-2 order-2 font-sans font-black",
                    "text-[16px] leading-[20px]"
                  )}
                >
                  Restoring Ecosystems
                </div>
              </div>
            </motion.div>

            <motion.div style={{opacity: ctaOpacity, x: ctaX, y: ctaY}}>
              <Button
                id="exploremap"
                variant="primary"
                className="rounded-none ml-48 md:ml-32 shadow-md"
                asChild
              >
                <Link
                  href="https://tntbc.maps.arcgis.com/apps/webappviewer/index.html?id=2d0f0c100a0147c49872e2b0bdfe5c50"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  EXPLORE MAP
                </Link>
              </Button>
            </motion.div>
          </section>
        </div>
      </div>
    </>
  );
};
