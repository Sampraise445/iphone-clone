import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { rightImg, watchImg } from "../utils";
import VideoCarousel from "./VideoCarousel";

const Highlights = () => {
  useGSAP(() => {
    gsap.to("#title", { opacity: 1, y: 0, duration: 1, ease: "power3.out" });
    gsap.to(".highlight-item", {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    });
  }, []);

  return (
    <section
      id="highlights"
      className="w-screen overflow-hidden min-h-screen common-padding bg-zinc-900"
    >
      <div className="max-w-[1120px] mx-auto">
        {/* Top: Title + Links */}
        <div className="mb-12 w-full flex items-end justify-between flex-wrap gap-6">
          {/* Title */}
          <h1
            id="title"
            className="text-gray-200 lg:text-6xl md:text-5xl text-3xl 
              font-medium opacity-0 translate-y-20"
          >
            Get the highlights.
          </h1>

          {/* Links */}
          <div className="flex items-center gap-6">
            <p
              className="highlight-item flex items-center text-blue-500 text-lg font-semibold cursor-pointer opacity-0 translate-y-10 hover:opacity-80 transition-opacity"
            >
              Watch the film
              <img src={watchImg} alt="watch" className="ml-2 w-4 h-4" />
            </p>
            <p
              className="highlight-item flex items-center text-blue-500 text-lg font-semibold cursor-pointer opacity-0 translate-y-10 hover:opacity-80 transition-opacity"
            >
              Watch the event
              <img src={rightImg} alt="event" className="ml-2 w-4 h-4" />
            </p>
          </div>
        </div>

        {/* Video carousel */}
        <VideoCarousel />
      </div>
    </section>
  );
};

export default Highlights;
