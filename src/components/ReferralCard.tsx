'use client'

import styles from './ReferralCard.module.css'
import Spline from '@splinetool/react-spline'
import { Application } from '@splinetool/runtime'
import { useEffect, useRef } from 'react'

const ReferralCard = () => {
    const splineRef = useRef<Application | null>(null)
    const cardRef = useRef<HTMLDivElement>(null)
    const hasTriggeredRef = useRef(false)
    const boolVarNameRef = useRef<string | null>(null)
    
    // Function to trigger animation on mobile click
    const triggerAnimation = () => {
        if (!splineRef.current || hasTriggeredRef.current) {
            return
        }
        
        hasTriggeredRef.current = true
        const splineAny = splineRef.current as any
        
        // Method 1: Try setting the variable name that worked during load
        if (boolVarNameRef.current) {
            try {
                splineAny.setVariable(boolVarNameRef.current, true)
                return
            } catch (error) {
                // Try alternatives
            }
        }
        
        // Method 2: Try all variable name variations
        const boolNames = ['bool', 'Bool', 'BOOL', 'isPlaying', 'IsPlaying', 'play', 'Play', 'start', 'Start']
        for (const name of boolNames) {
            try {
                splineAny.setVariable(name, true)
                boolVarNameRef.current = name
                return
            } catch (error) {
                // Try next name
            }
        }
        
        // Method 3: Try triggering an event
        if (splineAny.triggerEvent) {
            const eventNames = ['play', 'start', 'Play', 'Start', 'animationStart', 'onPlay']
            for (const eventName of eventNames) {
                try {
                    splineAny.triggerEvent(eventName)
                    return
                } catch (error) {
                    // Try next event
                }
            }
        }
        
        // Method 4: Try calling play() method
        if (typeof splineAny.play === 'function') {
            try {
                splineAny.play()
            } catch (error) {
                // Fallback failed
            }
        }
    }
    
    const handleSplineLoad = (spline: Application) => {
        splineRef.current = spline
        spline.setBackgroundColor('transparent')
        
        const splineAny = spline as any
        
        // Helper function to try setting a variable with multiple name variations
        const trySetVariable = (possibleNames: string[], value: any) => {
            for (const name of possibleNames) {
                try {
                    splineAny.setVariable(name, value)
                    return name
                } catch (error) {
                    // Try next name
                }
            }
            return null
        }
        
        // Set vvalue variable
        trySetVariable(['vvalue', 'value', 'vValue', 'Value', 'VALUE'], '50€')
        
        // On desktop, start animation immediately. On mobile, wait for click
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
        
        // Set bool variable - delay to ensure Spline is fully ready
        setTimeout(() => {
            const boolVarName = trySetVariable(['bool', 'Bool', 'BOOL', 'isPlaying', 'IsPlaying'], isMobile ? false : true)
            boolVarNameRef.current = boolVarName
            
            if (!isMobile && boolVarName) {
                // Desktop: ensure bool is true
                try {
                    splineAny.setVariable(boolVarName, true)
                } catch (error) {
                    // Variable setting failed
                }
            } else if (isMobile && boolVarName) {
                // Mobile: ensure bool is false, will be set to true on click
                try {
                    splineAny.setVariable(boolVarName, false)
                } catch (error) {
                    // Variable setting failed
                }
            }
        }, 100)
    }
    
    // Set up click handler on mobile
    useEffect(() => {
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
        if (!isMobile || !cardRef.current) return
        
        const handleClick = (e: MouseEvent) => {
            // Only trigger if clicking on the card itself or Spline area, not the button
            const target = e.target as HTMLElement
            if (target.closest('button')) {
                return // Don't trigger if clicking button
            }
            
            triggerAnimation()
        }
        
        cardRef.current.addEventListener('click', handleClick)
        
        return () => {
            if (cardRef.current) {
                cardRef.current.removeEventListener('click', handleClick)
            }
        }
    }, [])
    
    return (
        <div ref={cardRef} className={styles.container}>
            <div className={styles.CardReferral}>
                <div className={styles.CardReferralContent}>
                    <div className={styles.CardReferralSpline}>
                        <Spline 
                            scene="/spline/referral-animation/scene.splinecode"
                            onLoad={handleSplineLoad}
                            style={{ background: 'transparent' }}
                        />
                    </div>
                    <div className={styles.CardReferralHead}>
                        <span className={styles.CardReferralEyebrow}>REFER A FRIEND</span>
                        <h3 className={styles.CardReferralTitle}>Share Circle Health</h3>
                    </div>
                    <button className={styles.CardReferralButton}>
                        Get Started
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ReferralCard

