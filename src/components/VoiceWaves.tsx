import { motion } from 'motion/react';

export const VoiceWaves = () => {
  return (
    <div className="flex items-center justify-center gap-2 h-16">
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          animate={{
            height: [10, 30, 10],
            backgroundColor: ['#3B82F6', '#60A5FA', '#3B82F6'],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.2,
          }}
          className="w-2 rounded-full"
        />
      ))}
    </div>
  );
};
