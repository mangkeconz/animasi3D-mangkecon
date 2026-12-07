
import React from "react";

type BlockProps = {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
};

const Block: React.FC<BlockProps> = ({
  position,
  size,
  color,
}) => (
  <mesh position={position} castShadow receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={0.85} />
  </mesh>
);

export const OfficeBackground: React.FC = () => {
  return (
    <group>
      {/* LANTAI */}
      <mesh
        position={[0, -1.08, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#806044" roughness={1} />
      </mesh>

      {/* DINDING BELAKANG */}
      <Block
        position={[0, 1.5, -3]}
        size={[10, 5.2, 0.25]}
        color="#e8d6b8"
      />

      {/* DINDING SAMPING */}
      <Block
        position={[-5, 1.5, 0]}
        size={[0.25, 5.2, 6]}
        color="#d9c3a0"
      />

      {/* LIST KAYU DINDING */}
      <Block
        position={[0, -0.85, -2.82]}
        size={[10, 0.25, 0.12]}
        color="#68472e"
      />

      {/* JENDELA */}
      <Block
        position={[1.7, 1.65, -2.84]}
        size={[2.3, 1.65, 0.06]}
        color="#8bc5d8"
      />

      {/* FRAME JENDELA */}
      <Block
        position={[1.7, 1.65, -2.77]}
        size={[0.09, 1.8, 0.08]}
        color="#68472e"
      />
      <Block
        position={[1.7, 1.65, -2.76]}
        size={[2.4, 0.09, 0.08]}
        color="#68472e"
      />
      <Block
        position={[1.7, 1.65, -2.76]}
        size={[0.09, 1.8, 0.08]}
        color="#68472e"
      />
      <Block
        position={[1.7, 1.65, -2.76]}
        size={[2.3, 0.07, 0.08]}
        color="#68472e"
      />

      {/* MEJA KERJA DI SISI KIRI */}
      <Block
        position={[-1.9, -0.15, -0.7]}
        size={[1.9, 0.16, 0.9]}
        color="#805333"
      />

      {/* KAKI MEJA */}
      {[-2.65, -1.15].map((x) => (
        <React.Fragment key={x}>
          <Block
            position={[x, -0.62, -1.02]}
            size={[0.12, 0.85, 0.12]}
            color="#563923"
          />
          <Block
            position={[x, -0.62, -0.38]}
            size={[0.12, 0.85, 0.12]}
            color="#563923"
          />
        </React.Fragment>
      ))}

      {/* KOMPUTER */}
      <Block
        position={[-1.9, 0.35, -0.82]}
        size={[0.85, 0.58, 0.09]}
        color="#292d32"
      />
      <Block
        position={[-1.9, 0.36, -0.76]}
        size={[0.72, 0.43, 0.025]}
        color="#65a9b5"
      />
      <Block
        position={[-1.9, -0.02, -0.82]}
        size={[0.12, 0.25, 0.12]}
        color="#454545"
      />

      {/* KEYBOARD */}
      <Block
        position={[-1.9, -0.055, -0.2]}
        size={[0.65, 0.035, 0.22]}
        color="#292929"
      />

      {/* KURSI */}
      <Block
        position={[-1.9, -0.35, 0.55]}
        size={[0.8, 0.14, 0.75]}
        color="#70452f"
      />
      <Block
        position={[-1.9, 0.1, 0.88]}
        size={[0.8, 0.85, 0.13]}
        color="#49352c"
      />
      <Block
        position={[-1.9, -0.72, 0.55]}
        size={[0.12, 0.55, 0.12]}
        color="#39302b"
      />

      {/* RAK BUKU DI SISI KANAN */}
      <Block
        position={[3.25, 0.05, -2.55]}
        size={[1.25, 2.1, 0.45]}
        color="#70472e"
      />

      {/* AMBANG RAK */}
      {[-0.65, -0.05, 0.55, 1.0].map((y) => (
        <Block
          key={y}
          position={[3.25, y, -2.28]}
          size={[1.2, 0.07, 0.5]}
          color="#4d3425"
        />
      ))}

      {/* BUKU DI RAK */}
      {[
        ["#b85e45", 2.85, -0.34],
        ["#d4a64c", 3.12, -0.34],
        ["#557b65", 3.4, -0.34],
        ["#557b65", 2.9, 0.27],
        ["#b85e45", 3.2, 0.27],
        ["#d4a64c", 3.48, 0.27],
      ].map(([color, x, y], i) => (
        <Block
          key={i}
          position={[Number(x), Number(y), -2.2]}
          size={[0.19, 0.42, 0.12]}
          color={String(color)}
        />
      ))}

      {/* POT TANAMAN */}
      <Block
        position={[4.1, -0.65, -1.4]}
        size={[0.4, 0.4, 0.4]}
        color="#a65e3e"
      />
      <Block
        position={[4.1, -0.2, -1.4]}
        size={[0.18, 0.65, 0.18]}
        color="#4f8050"
      />
      <Block
        position={[3.85, -0.15, -1.4]}
        size={[0.35, 0.22, 0.18]}
        color="#578c53"
      />
      <Block
        position={[4.35, 0.05, -1.4]}
        size={[0.35, 0.25, 0.18]}
        color="#578c53"
      />
    </group>
  );
};
