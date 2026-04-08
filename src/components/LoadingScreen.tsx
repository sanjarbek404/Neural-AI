import { motion } from 'framer-motion';

export function LoadingScreen({ started }: { started: boolean }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-cyan-400"
      initial={{ opacity: 1 }}
      animate={{ opacity: started ? 0 : 1, pointerEvents: started ? 'none' : 'auto' }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          className="h-16 w-16 rounded-full border-4 border-cyan-500 border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <motion.h1
          className="mt-8 font-mono text-2xl font-bold tracking-[0.2em]"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          INITIALIZING_SYSTEM
        </motion.h1>
        <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-gray-800">
          <motion.div
            className="h-full bg-cyan-400"
            initial={{ width: '0%' }}
            animate={{ width: started ? '100%' : '80%' }}
            transition={{ duration: started ? 0.5 : 2, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
