"use client"

import { motion } from "framer-motion"

interface EntangledXLogoProps {
  className?: string
  animated?: boolean
}

export default function EntangledXLogo({ className = "", animated = false }: EntangledXLogoProps) {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { type: "spring", duration: 1.5, bounce: 0, delay: i * 0.3 },
        opacity: { duration: 0.5, delay: i * 0.3 },
      },
    }),
  }

  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      {animated ? (
        <>
          <motion.path
            d="M30,20 Q10,50 30,80"
            fill="none"
            stroke="black"
            strokeWidth="6"
            strokeLinecap="round"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            custom={0}
          />
          <motion.path
            d="M30,20 Q65,10 80,50"
            fill="none"
            stroke="#4CAF50"
            strokeWidth="6"
            strokeLinecap="round"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          />
          <motion.path
            d="M30,80 Q65,90 80,50"
            fill="none"
            stroke="#F44336"
            strokeWidth="6"
            strokeLinecap="round"
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            custom={2}
          />
          <motion.circle
            cx="30"
            cy="20"
            r="4"
            fill="black"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
          <motion.circle
            cx="80"
            cy="50"
            r="4"
            fill="#4CAF50"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          />
          <motion.circle
            cx="30"
            cy="80"
            r="4"
            fill="#F44336"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          />
        </>
      ) : (
        <>
          <path d="M30,20 Q10,50 30,80" fill="none" stroke="black" strokeWidth="6" strokeLinecap="round" />
          <path d="M30,20 Q65,10 80,50" fill="none" stroke="#4CAF50" strokeWidth="6" strokeLinecap="round" />
          <path d="M30,80 Q65,90 80,50" fill="none" stroke="#F44336" strokeWidth="6" strokeLinecap="round" />
          <circle cx="30" cy="20" r="4" fill="black" />
          <circle cx="80" cy="50" r="4" fill="#4CAF50" />
          <circle cx="30" cy="80" r="4" fill="#F44336" />
        </>
      )}
    </svg>
  )
}

