import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useState, useRef } from "react";
import ModelView from "./ModelView";
import { yellowImg } from "../utils";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber"; // required for 3D
import { View } from "@react-three/drei";   // required for <View.Port />

const Model = () => {
  // active size state (small/large)
  const [size, setSize] = useState("small");

  // model state (title, colors, image)
  const [model, setModel] = useState({
    title: "iPhone 15 Pro in Natural Titanium",
    color: ["#8F8A81", "#FFE789", "#6F6C64"],
    img: yellowImg,
  });

  // available sizes for toggle
  const sizes = [
    { label: "S", value: "small" },
    { label: "L", value: "large" },
  ];

  // refs for 3D camera & models
  const cameraControlSmall = useRef();
  const cameraControlLarge = useRef();
  const small = useRef(new THREE.Group());
  const large = useRef(new THREE.Group());

  const [smallRotation, setSmallRotation] = useState(0);
  const [largeRotation, setLargeRotation] = useState(0);

  // gsap animation
  useGSAP(() => {
    gsap.to("#heading", { y: 0, opacity: 1 });
  }, []);

  return (
    <section className="sm:py-32 py-20 sm:px-10 px-5">
      {/* wrapper */}
      <div className="relative max-w-[1120px] mx-auto">
        {/* animated heading */}
        <h1
          id="heading"
          className="text-gray-200 lg:text-6xl md:text-5xl text-3xl 
           lg:mb-0 mb-5 font-medium opacity-0 translate-y-20"
        >
          Take a closer look.
        </h1>

        <div className="flex flex-col items-center mt-5">
          {/* 3D viewer area */}
          <div className="w-full h-[75vh] md:h-[90vh] overflow-hidden relative">
            <ModelView
              index={1}
              groupRef={small}
              gsapType="view1"
              controlRef={cameraControlSmall}
              setRotationState={setSmallRotation}
              item={model}
              size={size}
            />

            <ModelView
              index={2}
              groupRef={large}
              gsapType="view2"
              controlRef={cameraControlLarge}
              setRotationState={setLargeRotation}
              item={model}
              size={size}
            />

            {/* 3D Canvas */}
            <Canvas
              className="w-full h-full"
              style={{
                position: "fixed",
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
                overflow: "hidden",
              }}
              eventSource={document.getElementById("root")} // ⚠️ only safe on client
            >
              <View.Port />
            </Canvas>
          </div>

          {/* controls */}
          <div className="mx-auto w-full mt-6">
            {/* model title */}
            <p className="text-sm font-light text-center mb-5">{model.title}</p>

            {/* color + size controls centered */}
            <div className="flex flex-col items-center gap-4">
              {/* color circles */}
              <ul className="flex">
                {model.color.map((clr, i) => (
                  <li
                    key={i}
                    className="w-6 h-6 rounded-full mx-2 cursor-pointer border border-gray-400"
                    style={{ backgroundColor: clr }}
                    onClick={() => setModel({ ...model, selectedColor: clr })}
                  ></li>
                ))}
              </ul>

              {/* size switch */}
              <div className="flex justify-center">
                <div className="flex items-center gap-1 bg-gray-300 backdrop-blur p-1 rounded-full scale-90">
                  {sizes.map(({ label, value }) => (
                    <span
                      key={label}
                      className="w-8 h-8 text-xs flex justify-center items-center 
                      rounded-full transition-all cursor-pointer"
                      style={{
                        backgroundColor:
                          size === value ? "white" : "transparent",
                        color: size === value ? "black" : "white",
                      }}
                      onClick={() => setSize(value)}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Model;
