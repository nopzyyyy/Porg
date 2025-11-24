'use client'

import { cn } from '@/lib/utils'
import { HTMLMotionProps, motion } from 'framer-motion'
import { forwardRef } from 'react'

interface ButtonProps extends HTMLMotionProps<'button'> {
    variant?: 'primary' | 'outline' | 'ghost'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', children, ...props }, ref) => {
        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                    'relative px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider transition-colors overflow-hidden',
                    {
                        'bg-white text-black hover:bg-gray-200': variant === 'primary',
                        'border border-white/20 text-white hover:bg-white/10': variant === 'outline',
                        'text-white hover:bg-white/5': variant === 'ghost',
                    },
                    className
                )}
                {...props}
            >
                <span className="relative z-10">{children as React.ReactNode}</span>
            </motion.button>
        )
    }
)

Button.displayName = 'Button'

export default Button
