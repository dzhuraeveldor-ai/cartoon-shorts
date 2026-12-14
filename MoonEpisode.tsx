import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const StarField: React.FC = () => {
  const stars = Array.from({length: 90}, (_, i) => {
    const a = i * 2.399963;
    const ring = 3.2 + (i % 7) * 0.42;
    return {
      x: Math.cos(a) * ring,
      y: Math.sin(a) * ring * 1.55,
      z: -2 - (i % 5) * 0.8,
      size: 0.018 + (i % 4) * 0.008,
    };
  });

  return (
    <group>
      {stars.map((star, i) => (
        <mesh key={i} position={[star.x, star.y, star.z]}>
          <sphereGeometry args={[star.size, 6, 6]} />
          <meshBasicMaterial color={i % 5 === 0 ? '#9ecbff' : '#ffffff'} />
        </mesh>
      ))}
    </group>
  );
};

const Earth: React.FC<{frame: number}> = ({frame}) => {
  return (
    <group position={[0, -0.65, 0]} rotation={[0.08, frame * 0.002, -0.12]}>
      <mesh>
        <sphereGeometry args={[1.65, 64, 64]} />
        <meshStandardMaterial
          color="#1769aa"
          roughness={0.82}
          metalness={0.02}
        />
      </mesh>

      {/* Simple stylized land shapes on the visible side of the globe. */}
      <mesh position={[-0.48, 0.63, 1.18]} rotation={[0.2, -0.25, 0.4]} scale={[0.42, 0.72, 0.12]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#55a86b" roughness={1} />
      </mesh>
      <mesh position={[0.55, 0.18, 1.27]} rotation={[0.1, 0.3, -0.35]} scale={[0.3, 0.5, 0.1]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#68b875" roughness={1} />
      </mesh>
      <mesh position={[-0.2, -0.65, 1.22]} rotation={[0.2, 0.1, 0.6]} scale={[0.22, 0.4, 0.1]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#4d9d65" roughness={1} />
      </mesh>
      <mesh position={[0.2, 0, 0]} scale={1.675}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial color="#4bb9ff" wireframe transparent opacity={0.035} />
      </mesh>
    </group>
  );
};

const Moon: React.FC<{frame: number}> = ({frame}) => {
  const visibility = interpolate(
    frame,
    [0, 449, 450, 599, 600, 1800],
    [1, 1, 0, 0, 1, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <group
      position={[2.05, 1.25, 0]}
      rotation={[0.25, frame * 0.0015, frame * 0.0007]}
      scale={visibility}
    >
      <mesh>
        <sphereGeometry args={[0.56, 48, 48]} />
        <meshStandardMaterial color="#c9cbd1" roughness={1} />
      </mesh>
      <mesh position={[-0.16, 0.16, 0.48]} scale={[0.14, 0.1, 0.025]}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshStandardMaterial color="#a6a9b0" roughness={1} />
      </mesh>
      <mesh position={[0.2, -0.14, 0.49]} scale={[0.09, 0.07, 0.02]}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshStandardMaterial color="#a6a9b0" roughness={1} />
      </mesh>
    </group>
  );
};

export const MoonEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#050816'}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{position: [0, 0, 9], fov: 38}}
        dpr={[1, 1.5]}
        style={{width: '100%', height: '100%'}}
      >
        <ambientLight intensity={0.42} />
        <directionalLight position={[4, 5, 7]} intensity={2.2} />
        <pointLight position={[-4, -2, 3]} intensity={0.55} color="#286bff" />
        <StarField />
        <Earth frame={frame} />
        <Moon frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
