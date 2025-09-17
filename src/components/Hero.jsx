import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroVideo, smallHeroVideo } from "../utils/index";

const Hero = () => {
  // SSR-safe: don't read window during initial render
  const [videoSrc, setVideoSrc] = useState(null);

  useEffect(() => {
    const pickSrc = () =>
      window.innerWidth < 760 ? smallHeroVideo : heroVideo;

    // set initial src on client
    setVideoSrc(pickSrc());

    // update on resize
    const onResize = () => setVideoSrc(pickSrc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useGSAP(() => {
    gsap.to("#hero-title", { opacity: 1, y: 0, duration: 1, delay: 0.6, ease: "power3.out" });
    gsap.to("#cta", { opacity: 1, y: 0, duration: 1, delay: 1.2, ease: "power3.out" });
  }, []);

  return (
    <section className="w-full h-[calc(100vh-60px)] bg-black relative flex flex-col justify-center items-center">
      {/* Title */}
      <h1
        id="hero-title"
 className="text-center font-semibold lg:text-7xl md:text-6xl text-4xl 
             bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400 
             bg-clip-text text-transparent tracking-tight"
      >
        iPhone 15 Pro
      </h1>

      {/* Video (renders once src is known client-side) */}
      <div className="md:w-10/12 w-11/12 max-w-[1120px] mt-6">
        {videoSrc && (
          <video
            key={videoSrc}               // force reload when source changes
            className="w-full h -auto"    // preserve aspect ratio
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => {
              // fallback: try small video if main fails
              if (videoSrc !== smallHeroVideo) setVideoSrc(smallHeroVideo);
            }}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}
      </div>

      {/* CTA */}
      <div
        id="cta"
        className="flex flex-col items-center opacity-0 translate-y-8 mt-8"
      >
        <a
          href="#highlights"
          className="px-6 py-2 rounded-3xl bg-blue-500 my-3
                     text-white font-medium transition-all
                     hover:bg-transparent hover:border hover:border-blue-500 hover:text-blue-300"
        >
          Buy
        </a>

        <p className="font-normal text-lg text-gray-300">
          from $199/month or $999
        </p>
      </div>
    </section>
  );
};

export default Hero;
