'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function Loader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Hide the loader after animation finishes (1s delay + 1.2s duration)
    const timer = setTimeout(() => {
      setLoading(false)
      document.body.style.overflow = ''
    }, 2300) 
    
    document.body.style.overflow = 'hidden'
    
    return () => {
      clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [])

  if (!loading) return null

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center pointer-events-none">
      {/* Left Door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: '-100%' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 1 }}
        className="absolute inset-y-0 left-0 w-1/2 bg-teal-deep overflow-hidden pointer-events-auto"
      >
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-y-0 left-0 w-screen flex items-center justify-center"
        >
           <motion.div
             initial={{ opacity: 1, scale: 1 }}
             animate={{ opacity: 0, scale: 3 }}
             transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 1 }}
           >
             <img 
               src="/logo-only.svg" 
               alt="" 
               className="h-48 sm:h-72 lg:h-96 w-auto object-contain"
               style={{ clipPath: 'inset(0 50% 0 0)' }}
             />
           </motion.div>
        </motion.div>
      </motion.div>

      {/* Right Door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: '100%' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 1 }}
        className="absolute inset-y-0 right-0 w-1/2 bg-teal-deep overflow-hidden pointer-events-auto border-l border-cream/5"
      >
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-y-0 right-0 w-screen flex items-center justify-center"
        >
           <motion.div
             initial={{ opacity: 1, scale: 1 }}
             animate={{ opacity: 0, scale: 3 }}
             transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 1 }}
           >
             <img 
               src="/logo-only.svg" 
               alt="" 
               className="h-48 sm:h-72 lg:h-96 w-auto object-contain"
               style={{ clipPath: 'inset(0 0 0 50%)' }}
             />
           </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
