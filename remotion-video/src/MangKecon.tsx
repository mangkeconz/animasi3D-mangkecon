
import React from "react";
import { useCurrentFrame } from "remotion";

const C = {
  skin: "#bd8054",
  skinLight: "#d99a6c",
  skinShadow: "#965c3d",
  hair: "#211913",
  hairLight: "#39291f",
  batik: "#392016",
  batikLight: "#9b6336",
  gold: "#c58a43",
  shirt: "#aeb4b5",
  shirtDark: "#7e898b",
  vest: "#68694a",
  vestLight: "#85825b",
  vestDark: "#41452f",
  shorts: "#25282a",
  shortsLight: "#383a38",
  sandal: "#54301c",
  sandalLight: "#8b5937",
  eye: "#17120e",
  white: "#fff0d5",
};

type CubeProps = {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  rotation?: [number, number, number];
};

const Cube: React.FC<CubeProps> = ({
  position,
  size,
  color,
  rotation = [0, 0, 0],
}) => (
  <mesh position={position} rotation={rotation} castShadow receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={0.88} />
  </mesh>
);

const BatikDiamond: React.FC<{
  x: number;
  y: number;
  z: number;
}> = ({ x, y, z }) => (
  <Cube
    position={[x, y, z]}
    size={[0.055, 0.075, 0.018]}
    color={C.batikLight}
    rotation={[0, 0, Math.PI / 4]}
  />
);

export const MangKecon: React.FC = () => {
  const frame = useCurrentFrame();

  const breathe = Math.sin(frame / 12) * 0.018;
const armSwing = Math.sin(frame / 15) * 0.055;

// Animasi menyapa dimulai sekitar detik ke-2
const waveEnvelope =
  frame >= 48 && frame <= 180
    ? Math.min(1, (frame - 48) / 18, (180 - frame) / 18)
    : 0;

const waveLift = waveEnvelope * 2.25;
const waveWiggle =
  waveEnvelope * Math.sin(frame * 0.65) * 0.18;

  return (
    <group position={[0, -1, 0]}>
      {/* BODY GROUP */}
      <group position={[0, breathe, 0]}>
        {/* NECK */}
        <Cube
          position={[0, 1.40, 0]}
          size={[0.23, 0.20, 0.25]}
          color={C.skin}
        />

        {/* SHIRT BODY */}
        <Cube
          position={[0, 0.99, 0]}
          size={[0.66, 0.73, 0.40]}
          color={C.shirt}
        />

        {/* SHIRT COLLAR */}
        <Cube
          position={[-0.11, 1.31, 0.22]}
          size={[0.18, 0.13, 0.045]}
          color={C.white}
          rotation={[0, 0, -0.35]}
        />
        <Cube
          position={[0.11, 1.31, 0.22]}
          size={[0.18, 0.13, 0.045]}
          color={C.white}
          rotation={[0, 0, 0.35]}
        />

        {/* SHIRT CENTER */}
        <Cube
          position={[0, 1.00, 0.213]}
          size={[0.10, 0.62, 0.025]}
          color="#c8c9c4"
        />

        {/* VEST SIDES */}
        <Cube
          position={[-0.215, 1.00, 0.225]}
          size={[0.23, 0.69, 0.09]}
          color={C.vest}
        />
        <Cube
          position={[0.215, 1.00, 0.225]}
          size={[0.23, 0.69, 0.09]}
          color={C.vest}
        />

        {/* VEST LAPELS */}
        <Cube
          position={[-0.105, 1.27, 0.275]}
          size={[0.15, 0.20, 0.045]}
          color={C.vestLight}
          rotation={[0, 0, -0.25]}
        />
        <Cube
          position={[0.105, 1.27, 0.275]}
          size={[0.15, 0.20, 0.045]}
          color={C.vestLight}
          rotation={[0, 0, 0.25]}
        />

        {/* VEST POCKETS */}
        <Cube
          position={[-0.215, 0.92, 0.278]}
          size={[0.145, 0.17, 0.045]}
          color={C.vestDark}
        />
        <Cube
          position={[0.215, 0.92, 0.278]}
          size={[0.145, 0.17, 0.045]}
          color={C.vestDark}
        />

        {/* POCKET FLAPS */}
        <Cube
          position={[-0.215, 1.025, 0.305]}
          size={[0.16, 0.055, 0.035]}
          color={C.vestLight}
        />
        <Cube
          position={[0.215, 1.025, 0.305]}
          size={[0.16, 0.055, 0.035]}
          color={C.vestLight}
        />

        {/* VEST BUTTONS */}
        {[0.77, 0.96, 1.15].map((y) => (
          <Cube
            key={y}
            position={[0, y, 0.28]}
            size={[0.045, 0.045, 0.025]}
            color={C.gold}
          />
        ))}

        {/* SHORTS */}
        <Cube
          position={[0, 0.48, 0]}
          size={[0.65, 0.36, 0.40]}
          color={C.shorts}
        />

        {/* SHORTS HEM */}
        <Cube
          position={[-0.17, 0.31, 0.015]}
          size={[0.26, 0.055, 0.41]}
          color={C.shortsLight}
        />
        <Cube
          position={[0.17, 0.31, 0.015]}
          size={[0.26, 0.055, 0.41]}
          color={C.shortsLight}
        />

        {/* LEFT ARM */}
        <group position={[-0.40, 1.25, 0]} rotation={[0, 0, armSwing]}>
          <Cube
            position={[-0.035, -0.15, 0]}
            size={[0.28, 0.31, 0.40]}
            color={C.shirt}
          />
          <Cube
            position={[-0.055, -0.40, 0]}
            size={[0.20, 0.25, 0.27]}
            color={C.skin}
          />
          <Cube
            position={[-0.055, -0.58, 0.025]}
            size={[0.21, 0.14, 0.25]}
            color={C.skinLight}
          />
        </group>

        {/* RIGHT ARM */}
        <group
  position={[0.40, 1.25, 0]}
  rotation={[0, 0, -armSwing + waveLift + waveWiggle]}
>
          <Cube
            position={[0.035, -0.15, 0]}
            size={[0.28, 0.31, 0.40]}
            color={C.shirt}
          />
          <Cube
            position={[0.055, -0.40, 0]}
            size={[0.20, 0.25, 0.27]}
            color={C.skin}
          />
          <Cube
            position={[0.055, -0.58, 0.025]}
            size={[0.21, 0.14, 0.25]}
            color={C.skinLight}
          />
        </group>

        {/* LEFT LEG */}
        <group position={[-0.18, 0.31, 0]}>
          <Cube
            position={[0, -0.12, 0]}
            size={[0.25, 0.43, 0.30]}
            color={C.skin}
          />
          <Cube
            position={[0, -0.37, 0.045]}
            size={[0.32, 0.11, 0.44]}
            color={C.sandal}
          />
          <Cube
            position={[0, -0.30, 0.16]}
            size={[0.20, 0.065, 0.09]}
            color={C.sandalLight}
          />
        </group>

        {/* RIGHT LEG */}
        <group position={[0.18, 0.31, 0]}>
          <Cube
            position={[0, -0.12, 0]}
            size={[0.25, 0.43, 0.30]}
            color={C.skin}
          />
          <Cube
            position={[0, -0.37, 0.045]}
            size={[0.32, 0.11, 0.44]}
            color={C.sandal}
          />
          <Cube
            position={[0, -0.30, 0.16]}
            size={[0.20, 0.065, 0.09]}
            color={C.sandalLight}
          />
        </group>
      </group>

      {/* HEAD GROUP */}
      <group position={[0, 1.62 + breathe, 0]}>
        {/* FACE */}
        <Cube
          position={[0, 0, 0]}
          size={[0.78, 0.73, 0.65]}
          color={C.skin}
        />

        {/* CHEEKS */}
        <Cube
          position={[-0.25, -0.16, 0.315]}
          size={[0.16, 0.15, 0.035]}
          color={C.skinLight}
        />
        <Cube
          position={[0.25, -0.16, 0.315]}
          size={[0.16, 0.15, 0.035]}
          color={C.skinLight}
        />

        {/* EARS */}
        <Cube
          position={[-0.42, -0.02, 0]}
          size={[0.12, 0.21, 0.20]}
          color={C.skinLight}
        />
        <Cube
          position={[0.42, -0.02, 0]}
          size={[0.12, 0.21, 0.20]}
          color={C.skinLight}
        />

        {/* HAIR TOP */}
        <Cube
          position={[0, 0.39, -0.025]}
          size={[0.86, 0.20, 0.70]}
          color={C.hair}
        />

        {/* HAIR SIDES */}
        <Cube
          position={[-0.385, 0.22, 0]}
          size={[0.09, 0.34, 0.64]}
          color={C.hair}
        />
        <Cube
          position={[0.385, 0.22, 0]}
          size={[0.09, 0.34, 0.64]}
          color={C.hair}
        />

        {/* HAIR LOCKS */}
        <Cube
          position={[-0.22, 0.43, 0.29]}
          size={[0.25, 0.12, 0.12]}
          color={C.hairLight}
        />
        <Cube
          position={[0.08, 0.46, 0.29]}
          size={[0.30, 0.10, 0.10]}
          color={C.hairLight}
        />

        {/* BATIK HEADBAND - FRONT */}
        <Cube
          position={[0, 0.245, 0.355]}
          size={[0.82, 0.15, 0.085]}
          color={C.batik}
        />

        {/* BATIK HEADBAND - SIDES */}
        <Cube
          position={[-0.405, 0.245, 0]}
          size={[0.075, 0.15, 0.66]}
          color={C.batik}
        />
        <Cube
          position={[0.405, 0.245, 0]}
          size={[0.075, 0.15, 0.66]}
          color={C.batik}
        />

        {/* BATIK GOLD BORDER */}
        <Cube
          position={[0, 0.32, 0.405]}
          size={[0.78, 0.025, 0.025]}
          color={C.batikLight}
        />
        <Cube
          position={[0, 0.17, 0.405]}
          size={[0.78, 0.025, 0.025]}
          color={C.batikLight}
        />

        {/* BATIK MOTIFS */}
        {[-0.30, -0.15, 0, 0.15, 0.30].map((x) => (
          <BatikDiamond
            key={x}
            x={x}
            y={0.245}
            z={0.414}
          />
        ))}

        {/* EYEBROWS */}
        <Cube
          position={[-0.18, 0.13, 0.35]}
          size={[0.18, 0.055, 0.045]}
          color={C.hair}
        />
        <Cube
          position={[0.18, 0.13, 0.35]}
          size={[0.18, 0.055, 0.045]}
          color={C.hair}
        />

        {/* EYES */}
        <Cube
          position={[-0.18, 0.015, 0.337]}
          size={[0.13, 0.15, 0.035]}
          color={C.white}
        />
        <Cube
          position={[0.18, 0.015, 0.337]}
          size={[0.13, 0.15, 0.035]}
          color={C.white}
        />

        <Cube
          position={[-0.18, 0.015, 0.36]}
          size={[0.06, 0.095, 0.025]}
          color={C.eye}
        />
        <Cube
          position={[0.18, 0.015, 0.36]}
          size={[0.06, 0.095, 0.025]}
          color={C.eye}
        />

        {/* NOSE */}
        <Cube
          position={[0, -0.12, 0.39]}
          size={[0.13, 0.14, 0.12]}
          color={C.skinLight}
        />

        {/* MOUSTACHE */}
        <Cube
          position={[-0.105, -0.235, 0.395]}
          size={[0.23, 0.09, 0.08]}
          color={C.hair}
        />
        <Cube
          position={[0.105, -0.235, 0.395]}
          size={[0.23, 0.09, 0.08]}
          color={C.hair}
        />

        {/* MOUTH */}
        <Cube
          position={[0, -0.34, 0.355]}
          size={[0.13, 0.025, 0.025]}
          color="#54251d"
        />
      </group>
    </group>
  );
};
