import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          exit={{ opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="preloader-mark"
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: [0, 1, 0.6, 1], letterSpacing: '0.08em' }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          >
            J-36
          </motion.div>

          <div className="preloader-bar">
            <motion.i
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <motion.span
            className="preloader-sub label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Initializing flight systems
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
