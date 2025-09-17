import React, { Suspense } from "react";
import { PerspectiveCamera, View } from "@react-three/drei";
import Lights from "./Lights";
import IPhone from "./IPhone";

const ModelView = ({ index, gsapType }) => {
  return (
    <div className="w-full h-full border-2 border-red-500">
      <View
        index={index}
        id={gsapType}
        className={`${index === 2 ? "right-[-100%]" : ""}`}
      >
        <ambientLight intensity={0.3} />
        <PerspectiveCamera makeDefault position={[0, 0, 4]} />

        <Lights />

        <Suspense fallback={null }>
          <IPhone />
        </Suspense>
      </View>
    </div>
  );
};

export default ModelView;
