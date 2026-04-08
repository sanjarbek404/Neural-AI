import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface InfoPanelProps {
  node: { id: number; title: string; description: string; type: string } | null;
  onClose: () => void;
}

export function InfoPanel({ node, onClose }: InfoPanelProps) {
  return (
    <AnimatePresence>
      {node && (
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 50, scale: 0.95 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="fixed right-8 top-1/4 z-40 w-80 rounded-xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,255,0.1)]"
        >
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-400 transition-colors hover:text-white"
          >
            <X size={20} />
          </button>
          
          <div className="mb-4 flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              {node.type}
            </span>
          </div>
          
          <h3 className="mb-2 text-2xl font-bold text-white">{node.title}</h3>
          <p className="text-sm leading-relaxed text-gray-300">
            {node.description}
          </p>
          
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
            <div>
              <div className="text-xs text-gray-500">STATUS</div>
              <div className="font-mono text-sm text-green-400">ONLINE</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">LATENCY</div>
              <div className="font-mono text-sm text-white">12ms</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
