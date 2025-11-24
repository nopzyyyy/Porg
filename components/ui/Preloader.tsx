'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true)
    const [counter, setCounter] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setCounter((prev) => {
                if (prev < 100) {
                    return prev + 1
                }
                clearInterval(timer)
                return 100
            })
        }, 20)

        const timeout = setTimeout(() => {
            setIsLoading(false)
        }, 2500)

        return () => {
            clearInterval(timer)
            clearTimeout(timeout)
        }
    }, [])

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a0a0a] text-white"
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                >
                    <div className="relative overflow-hidden">
                        <motion.h1
                            className="text-9xl font-black tracking-tighter"
                            initial={{ y: 100 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                        >
                            {counter}%
                        </motion.h1>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
