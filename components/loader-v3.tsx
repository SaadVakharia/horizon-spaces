'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function LoaderV3() {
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
      {/* Top Door */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: '-100%' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 1 }}
        className="absolute inset-x-0 top-0 h-1/2 bg-teal-deep overflow-hidden pointer-events-auto border-b border-cream/5"
      >
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-x-0 top-0 h-screen flex items-center justify-center"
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
               style={{ clipPath: 'inset(0 0 50% 0)' }}
             />
           </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom Door */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: '100%' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 1 }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-teal-deep overflow-hidden pointer-events-auto border-t border-cream/5"
      >
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-x-0 bottom-0 h-screen flex items-center justify-center"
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
               style={{ clipPath: 'inset(50% 0 0 0)' }}
             />
           </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
