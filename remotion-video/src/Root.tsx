
import React from "react";
import { Composition } from "remotion";
import { Scene } from "./Scene";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MangKecon"
      component={Scene}
      durationInFrames={240}
      fps={24}
      width={1920}
      height={1080}
    />
  );
};
