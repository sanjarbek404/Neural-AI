import { useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sphere, Line, Points, PointMaterial, useScroll } from '@react-three/drei';
import * as THREE from 'three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

interface NodeData {
  id: number;
  position: THREE.Vector3;
  connections: number[];
  title: string;
  description: string;
  type: string;
}

interface NeuralNetworkProps {
  onNodeClick: (node: NodeData) => void;
}

const NODE_COUNT = 40;
const CONNECTION_DISTANCE = 4.5;

function PulseNode({ node, hoveredNode, setHoveredNode, onNodeClick }: any) {
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const [randomOffset] = useState(() => Math.random() * Math.PI * 2);

  useFrame((state) => {
    if (materialRef.current && hoveredNode !== node.id) {
      // Pulse effect
      const pulse = Math.sin(state.clock.elapsedTime * 2 + randomOffset) * 0.5 + 0.5;
      materialRef.current.emissiveIntensity = 0.5 + pulse * 1.5;
    }
  });

  return (
    <Sphere
      position={node.position}
      args={[0.15, 16, 16]}
      onClick={(e) => {
        e.stopPropagation();
        onNodeClick(node);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHoveredNode(node.id);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHoveredNode(null);
        document.body.style.cursor = 'auto';
      }}
    >
      <meshStandardMaterial
        ref={materialRef}
        color={hoveredNode === node.id ? '#ffffff' : node.type === 'INPUT' ? '#00ffff' : node.type === 'OUTPUT' ? '#ff00ff' : '#4444ff'}
        emissive={hoveredNode === node.id ? '#ffffff' : node.type === 'INPUT' ? '#00ffff' : node.type === 'OUTPUT' ? '#ff00ff' : '#4444ff'}
        emissiveIntensity={hoveredNode === node.id ? 3 : 0.5}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
}

export function NeuralNetwork({ onNodeClick }: NeuralNetworkProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse, viewport } = useThree();
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const scroll = useScroll();

  // Generate nodes
  const nodes = useMemo(() => {
    const data: NodeData[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 3 + Math.random() * 4; // Radius between 3 and 7

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      data.push({
        id: i,
        position: new THREE.Vector3(x, y, z),
        connections: [],
        title: `NODE_${i.toString().padStart(3, '0')}`,
        description: `Processing unit ${i}. Handles distributed computational tasks and data routing across the neural pathway.`,
        type: i % 3 === 0 ? 'INPUT' : i % 3 === 1 ? 'HIDDEN' : 'OUTPUT',
      });
    }

    // Generate connections based on distance
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (data[i].position.distanceTo(data[j].position) < CONNECTION_DISTANCE) {
          data[i].connections.push(j);
        }
      }
    }
    return data;
  }, []);

  // Generate lines
  const lines = useMemo(() => {
    const lineData: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    nodes.forEach((node) => {
      node.connections.forEach((targetId) => {
        lineData.push({
          start: node.position,
          end: nodes[targetId].position,
        });
      });
    });
    return lineData;
  }, [nodes]);

  // Generate particles for background
  const particles = useMemo(() => {
    const positions = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Auto rotation
    groupRef.current.rotation.y += 0.001;
    groupRef.current.rotation.x += 0.0005;

    // Parallax effect based on mouse
    const targetX = (mouse.x * viewport.width) / 10;
    const targetY = (mouse.y * viewport.height) / 10;
    
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05;

    // Scroll effect
    const offset = scroll.offset; // 0 to 1
    groupRef.current.rotation.z = offset * Math.PI;
    state.camera.position.z = 15 - offset * 5;
    state.camera.position.y = offset * 2;
  });

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 10, 30]} />
      
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#ff00ff" />

      <group ref={groupRef}>
        {/* Nodes */}
        {nodes.map((node) => (
          <PulseNode
            key={node.id}
            node={node}
            hoveredNode={hoveredNode}
            setHoveredNode={setHoveredNode}
            onNodeClick={onNodeClick}
          />
        ))}

        {/* Connections */}
        {lines.map((line, i) => (
          <Line
            key={i}
            points={[line.start, line.end]}
            color="#ffffff"
            opacity={0.15}
            transparent
            lineWidth={1}
          />
        ))}

        {/* Background Particles */}
        <Points positions={particles} stride={3}>
          <PointMaterial
            transparent
            color="#88ccff"
            size={0.05}
            sizeAttenuation={true}
            depthWrite={false}
            opacity={0.4}
          />
        </Points>
      </group>

      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.5} />
      </EffectComposer>
    </>
  );
}
