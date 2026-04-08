import { motion } from 'framer-motion';
import { Github, Twitter, Mail, ChevronDown } from 'lucide-react';
import { Scroll } from '@react-three/drei';

export function Overlay() {
  return (
    <Scroll html style={{ width: '100%', height: '100%' }}>
      <div className="w-screen pointer-events-none text-white">
        {/* Hero Section */}
        <section className="relative flex h-screen flex-col items-center justify-center px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-center"
          >
            <h1 className="mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
              AI Neural System
            </h1>
            <p className="mx-auto max-w-2xl text-lg font-light tracking-wide text-gray-400 sm:text-xl">
              Visualizing Intelligence in Motion
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-10 flex flex-col items-center gap-2 text-gray-500"
          >
            <span className="font-mono text-xs uppercase tracking-widest">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown size={20} />
            </motion.div>
          </motion.div>
        </section>

        {/* About Section */}
        <section className="relative flex h-screen items-center px-8 sm:px-24">
          <div className="pointer-events-auto max-w-xl rounded-2xl border border-white/5 bg-black/20 p-8 backdrop-blur-md">
            <h2 className="mb-6 font-mono text-3xl font-bold text-cyan-400">01. ABOUT</h2>
            <p className="mb-4 text-lg leading-relaxed text-gray-300">
              This interactive visualization represents the complex architecture of modern artificial neural networks. Each node simulates an artificial neuron, processing and transmitting data across the network.
            </p>
            <p className="text-lg leading-relaxed text-gray-300">
              The glowing connections illustrate the flow of information, weighting, and activation patterns that allow the system to learn and adapt.
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section className="relative flex h-screen items-center justify-end px-8 sm:px-24">
          <div className="pointer-events-auto max-w-xl rounded-2xl border border-white/5 bg-black/20 p-8 backdrop-blur-md">
            <h2 className="mb-6 font-mono text-3xl font-bold text-purple-400">02. MODULES</h2>
            <div className="space-y-6">
              {[
                { name: 'Vision Processing', desc: 'Real-time object detection and spatial mapping.' },
                { name: 'Language Model', desc: 'Natural language understanding and generation.' },
                { name: 'Predictive Analytics', desc: 'Pattern recognition and future state forecasting.' }
              ].map((project, i) => (
                <div key={i} className="group cursor-pointer border-l-2 border-white/10 pl-4 transition-colors hover:border-purple-400">
                  <h3 className="text-xl font-semibold text-white group-hover:text-purple-300">{project.name}</h3>
                  <p className="text-gray-400">{project.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="relative flex h-screen flex-col items-center justify-center px-8">
          <div className="pointer-events-auto text-center">
            <h2 className="mb-8 font-mono text-4xl font-bold text-white">INITIALIZE_CONTACT</h2>
            <div className="flex gap-6 justify-center">
              <a href="#" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400">
                <Github size={24} />
              </a>
              <a href="#" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all hover:border-blue-400 hover:bg-blue-400/10 hover:text-blue-400">
                <Twitter size={24} />
              </a>
              <a href="#" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all hover:border-purple-400 hover:bg-purple-400/10 hover:text-purple-400">
                <Mail size={24} />
              </a>
            </div>
            <p className="mt-12 font-mono text-xs text-gray-600">
              SYSTEM VERSION 1.0.0 // SECURE CONNECTION ESTABLISHED
            </p>
          </div>
        </section>
      </div>
    </Scroll>
  );
}
