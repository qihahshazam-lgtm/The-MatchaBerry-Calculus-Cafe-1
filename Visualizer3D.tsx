
import React, { useRef, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, PerspectiveCamera, Html } from '@react-three/drei';
import * as THREE from 'three';
import * as math from 'mathjs';

// Aliasing intrinsic elements to capitalized variables to bypass JSX.IntrinsicElements type checks
const Mesh = 'mesh' as any;
const Group = 'group' as any;
const BoxGeometry = 'boxGeometry' as any;
const MeshBasicMaterial = 'meshBasicMaterial' as any;
const SphereGeometry = 'sphereGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;

interface Visualizer3DProps {
  expression: string;
  point?: { x: number; y: number };
  vector?: { u: number; v: number };
  mode: 'partial' | 'directional';
}

const Surface: React.FC<{ expression: string }> = ({ expression }) => {
  const { geometry, material } = useMemo(() => {
    const size = 6;
    const segments = 64;
    const geo = new THREE.PlaneGeometry(size, size, segments, segments);
    geo.rotateX(-Math.PI / 2);
    const positions = geo.attributes.position;
    
    let compiled: any;
    try {
      compiled = math.compile(expression);
    } catch (e) {
      compiled = math.compile('x^2 + y^2');
    }

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      try {
        const y = compiled.evaluate({ x, y: z }); 
        positions.setY(i, Math.max(-3, Math.min(3, y)));
      } catch {
        positions.setY(i, 0);
      }
    }
    geo.computeVertexNormals();

    const mat = new THREE.MeshPhysicalMaterial({
      color: '#A8C69F',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
      roughness: 0.2,
      metalness: 0.1,
    });

    return { geometry: geo, material: mat };
  }, [expression]);

  // Using capitalized Mesh variable to avoid intrinsic element type errors
  return <Mesh geometry={geometry} material={material} />;
};

const Axes: React.FC = () => {
  return (
    <Group>
      {/* X Axis - Red */}
      <Mesh position={[3.5, 0, 0]}>
        <BoxGeometry args={[7, 0.05, 0.05]} />
        <MeshBasicMaterial color="#ff4444" />
      </Mesh>
      <Html position={[3.8, 0.2, 0]}>
        <div className="text-[10px] font-bold text-red-600 bg-white/80 px-1 rounded">X-Axis</div>
      </Html>

      {/* Y Axis - Blue (Vertical in math, mapped to Y in 3D) */}
      <Mesh position={[0, 3.5, 0]}>
        <BoxGeometry args={[0.05, 7, 0.05]} />
        <MeshBasicMaterial color="#4444ff" />
      </Mesh>
      <Html position={[0.2, 3.8, 0]}>
        <div className="text-[10px] font-bold text-blue-600 bg-white/80 px-1 rounded">f(x,y)</div>
      </Html>

      {/* Z Axis - Green (mapped to math Y) */}
      <Mesh position={[0, 0, 3.5]}>
        <BoxGeometry args={[0.05, 0.05, 7]} />
        <MeshBasicMaterial color="#44aa44" />
      </Mesh>
      <Html position={[0, 0.2, 3.8]}>
        <div className="text-[10px] font-bold text-green-700 bg-white/80 px-1 rounded">Y-Axis</div>
      </Html>
    </Group>
  );
};

const PointMarker: React.FC<{ x: number; y: number; expression: string }> = ({ x, y, expression }) => {
  const zVal = useMemo(() => {
    try {
      const val = math.evaluate(expression, { x, y });
      return Math.max(-3, Math.min(3, val));
    } catch {
      return 0;
    }
  }, [x, y, expression]);

  return (
    <Group position={[x, zVal, y]}>
      <Mesh>
        <SphereGeometry args={[0.15, 32, 32]} />
        <MeshStandardMaterial color="#D67A8A" emissive="#D67A8A" emissiveIntensity={0.5} />
      </Mesh>
      <Html distanceFactor={10}>
        <div className="bg-strawberry-light/90 border border-strawberry text-strawberry p-1 rounded text-[8px] font-bold shadow-sm whitespace-nowrap">
          P({x}, {y}, {zVal.toFixed(2)})
        </div>
      </Html>
    </Group>
  );
};

const Scene: React.FC<Visualizer3DProps> = ({ expression, point, vector, mode }) => {
  return (
    <>
      <AmbientLight intensity={0.7} />
      <PointLight position={[10, 10, 10]} intensity={1.5} />
      <Surface expression={expression} />
      <Axes />
      {point && <PointMarker x={point.x} y={point.y} expression={expression} />}
      <Grid 
        infiniteGrid 
        fadeDistance={25} 
        sectionColor="#A8C69F" 
        cellColor="#FADADD" 
        sectionSize={1}
        cellSize={0.5}
      />
      <OrbitControls makeDefault minDistance={2} maxDistance={15} />
    </>
  );
};

const Visualizer3D: React.FC<Visualizer3DProps> = (props) => {
  return (
    <div className="w-full h-[500px] bg-white rounded-[2rem] overflow-hidden border-4 border-matcha-border relative shadow-2xl">
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <div className="bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-matcha border border-matcha shadow-sm">
          Interactive 3D Cafe Surface
        </div>
        <div className="bg-white/90 px-3 py-1 rounded-full text-[10px] font-medium text-gray-500 border border-gray-200">
          Red: X | Green: Y | Blue: f(x,y)
        </div>
      </div>
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[6, 6, 6]} fov={45} />
        <Scene {...props} />
      </Canvas>
    </div>
  );
};

export default Visualizer3D;
