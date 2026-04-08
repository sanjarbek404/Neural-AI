/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls } from '@react-three/drei';
import { NeuralNetwork } from './components/NeuralNetwork';
import { Overlay } from './components/Overlay';
import { InfoPanel } from './components/InfoPanel';
import { LoadingScreen } from './components/LoadingScreen';

export default function App() {
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setStarted(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden bg-black font-sans selection:bg-cyan-500/30">
      <LoadingScreen started={started} />
      
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
          <Suspense fallback={null}>
            <ScrollControls pages={4} damping={0.2}>
              <NeuralNetwork onNodeClick={setSelectedNode} />
              <Overlay />
            </ScrollControls>
          </Suspense>
        </Canvas>
      </div>

      <InfoPanel node={selectedNode} onClose={() => setSelectedNode(null)} />
    </div>
  );
}
