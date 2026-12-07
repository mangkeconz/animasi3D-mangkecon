
import React from "react";
import { OfficeBackground } from "./OfficeBackground";
import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MangKecon } from "./MangKecon";

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rotation = Math.sin(frame / 90) * 0.12;

  const titleOpacity = interpolate(
    frame,
    [0, 18, 205, 230],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#d8c6a8" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{
          position: [2.7, 2.0, 5.5],
          fov: 35,
        }}
        shadows
        style={{ backgroundColor: "#d8c6a8" }}
      >
        <color attach="background" args={["#d8c6a8"]} />

        {/* LIGHTING */}
        <ambientLight intensity={1.1} />

        <directionalLight
          position={[4, 7, 5]}
          intensity={2}
          castShadow
        />

        <directionalLight
          position={[-4, 3, -3]}
          intensity={0.7}
        />
<OfficeBackground />

{/* CHARACTER */}
<group rotation={[0, rotation, 0]}>
  <MangKecon />
</group>
        {/* CHARACTER */}
        <group rotation={[0, rotation, 0]}>
          <MangKecon />
        </group>
      </ThreeCanvas>

      {/* VIDEO TITLE */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 65,
          opacity: titleOpacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            color: "#fff5df",
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: 12,
            fontFamily: "Arial, sans-serif",
            textShadow: "0 4px 12px rgba(0,0,0,0.55)",
          }}
        >
          MANG KECON
        </div>

        <div
          style={{
            color: "#fff0d5",
            fontSize: 23,
            fontWeight: 600,
            letterSpacing: 5,
            marginTop: 8,
            textShadow: "0 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          CHARACTER INTRODUCTION
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
