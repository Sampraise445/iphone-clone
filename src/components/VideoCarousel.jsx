

import React, { useEffect, useState, useRef } from "react";
import { hightlightsSlides } from "../constants";
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { pauseImg, playImg, replayImg } from "../utils";
import { useGSAP } from "@gsap/react";

const VideoCarousel = () => {
  const videoRef = useRef([]);
  const videoSpanRef = useRef([]);
  const videoDivRef = useRef([]);

  const [loadedData, setLoadedData] = useState([]);
  const [video, setVideo] = useState({
    isEnd: false,
    startPlay: false,
    videoId: 0,
    isLastVideo: false,
    isPlaying: false
  });

  const { isEnd, isLastVideo, startPlay, videoId, isPlaying } = video;

  // Animate slide movement
  useGSAP(() => {
    gsap.to('#slider', {
      transform: `translateX(${-100 * videoId}%)`,
      duration: 2,
      ease: 'power2.inOut'
    });

    gsap.to('#video', {
      scrollTrigger: {
        trigger: '.video',
        toggleActions: 'restart none none none'
      },
      onComplete: () => {
        setVideo((pre) => ({
          ...pre,
          startPlay: true,
          isPlaying: true,
        }));
      }
    });
  }, [isEnd, videoId]);

  // Handle play/pause on video state change
  useEffect(() => {
    if (loadedData.length >= hightlightsSlides.length) {
      if (!isPlaying) {
        videoRef.current[videoId]?.pause();
      } else if (startPlay) {
        videoRef.current[videoId]?.play();
      }
    }
  }, [startPlay, videoId, isPlaying, loadedData]);

  // Save loaded metadata
  const handleLoadedMetadata = (i, e) => {
    setLoadedData((pre) => {
      if (!pre.includes(i)) return [...pre, e];
      return pre;
    });
  };

  // Progress tracking
  useEffect(() => {
    let currentProgress = 0;
    const span = videoSpanRef.current;

    if (span[videoId]) {
      const anim = gsap.to(span[videoId], {
        onUpdate: () => {
          const progress = Math.ceil(anim.progress() * 100);
          if (progress !== currentProgress) {
            currentProgress = progress;

            gsap.to(videoDivRef.current[videoId], {
              width: window.innerWidth < 760
                ? '8vw'
                : window.innerWidth < 1200
                  ? '6vw'
                  : '3vw'
            });

            gsap.to(span[videoId], {
              width: `${currentProgress}%`,
              backgroundColor: 'white',
              opacity: 1
            });
          }
        },
        onComplete: () => {
          if (isPlaying) {
            gsap.to(videoDivRef.current[videoId], {
              backgroundColor: '#afafaf'
            });
          }
        }
      });

      if (videoId === 0) {
        anim.restart();
      }

      const animUpdate = () => {
        const duration = hightlightsSlides[videoId]?.videoDuration || videoRef.current[videoId]?.duration || 1;
        anim.progress(videoRef.current[videoId]?.currentTime / duration);
      };

      if (isPlaying) {
        gsap.ticker.add(animUpdate);
      } else {
        gsap.ticker.remove(animUpdate);
      }

      return () => {
        gsap.ticker.remove(animUpdate);
      };
    }
  }, [videoId, startPlay, isPlaying]);

  // Handle play, end, reset
  const handleProcess = (type, i) => {
    switch (type) {
      case 'video-end':
        setVideo((pre) => ({ ...pre, isEnd: true, videoId: i + 1 }));
        break;
      case 'video-last':
        setVideo((pre) => ({ ...pre, isLastVideo: true }));
        break;
      case 'video-reset':
        setVideo((pre) => ({ ...pre, isLastVideo: false, videoId: 0 }));
        break;
      case 'play':
        setVideo((pre) => ({ ...pre, isPlaying: !pre.isPlaying }));
        break;
        case 'pause':
        setVideo((pre) => ({ ...pre, isPlaying: !pre.isPlaying }));
        break;
      default:
        return video;
    }
  };

  return (
    <>
      {/* Spacer between Get Highlights and Video Carousel */}
      <div className="h-10 sm:h-15" />

      {/* Video Carousel */}
     {/* Video Carousel Wrapper */}
<div className="w-full flex justify-center mt-20">
  <div className="relative w-[80vw] sm:w-[65vw] ">
    <div className="flex transition-transform duration-500 ease-in-out gap-6"> {/* <-- Add gap here */}
      {hightlightsSlides.map((list, i) => (
        <div
          key={list.id}
          id="slider"
          className="flex-shrink-0 w-full md:h-[70vh] sm:h-[50vh] h-[35vh] relative"
          style={{ marginRight: '1rem' }} // Optional extra margin on each slide
        >
          {/* Video Container */}
          <div className="w-full h-full flex justify-center items-center rounded-3xl overflow-hidden bg-black">
            <video
              id="video"
              playsInline
              preload="auto"
              muted
              className={`${
                list.id === 2 && 'translate-x-44'}
                pointer-events-none
                `}
              ref={(el) => (videoRef.current[i] = el)}
              onEnded={() =>
                i !== hightlightsSlides.length - 1
                  ? handleProcess("video-end", i)
                  : handleProcess("video-last")
              }
              onPlay={() =>
                setVideo((pre) => ({ ...pre, isPlaying: true }))
              }
              onLoadedMetadata={(e) => handleLoadedMetadata(i, e)}
            >
              <source src={list.video} type="video/mp4" />
            </video>
          </div>

          <div className="absolute top-12 left-[5%] z-10">
            {list.textLists.map((text) => (
              <p key={text} className="md:text-2xl text-xl font-medium">
                {text}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

{/* Control Section with gap above it */}
<div className="relative flex justify-center "> {/* Reduced mt-20 to mt-12 for closer spacing but still a gap */}
  <div className="flex items-center gap-4 py-10 px-16  backdrop-blur rounded-full shadow-md">
    {/* Dot indicators */}
    <div className="flex items-center gap-3 px-5 py-3  bg-[#2C2C2E] rounded-full shadow-md">
      {hightlightsSlides.map((_, i) => (
        <span
          key={i}
          ref={(el) => (videoDivRef.current[i] = el)}
          className="w-3 h-3  bg-gray-300 rounded-full relative overflow-hidden"  // Increased size from 3 to 6 for bolder dots
        >
          <span
            ref={(el) => (videoSpanRef.current[i] = el)}
            className="absolute top-0 left-0 w-full h-full rounded-full bg-white opacity-0"
            style={{ transition: 'width 0.3s ease', opacity: 1 }} // ensure smooth fill animation and visible
          />
        </span>
      ))}
    </div>
  </div>

  {/* Play / Pause / Replay button */}
  <button className="ml-7 p-20 rounded-full bg-[#2C2C2E] backdrop-blur flex-center">
    <img
      src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
      alt={isLastVideo ? 'replay' : !isPlaying ? 'play' : 'pause'}
      onClick={() => {
        isLastVideo
          ? handleProcess('video-reset')
          : handleProcess('play');
      }}
    />
  </button>
</div>

    </>
  );
};

export default VideoCarousel;
