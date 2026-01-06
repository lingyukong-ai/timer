"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"

export default function Timer() {
  const [hours, setHours] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isCountdown, setIsCountdown] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  
  // Use refs to track actual current values during countdown
  const hoursRef = useRef(0)
  const minutesRef = useRef(0)
  const secondsRef = useRef(0)
  
  // Track which field is being edited
  const [editingField, setEditingField] = useState<string | null>(null)
  
  // Update refs when state changes
  useEffect(() => {
    hoursRef.current = hours
    minutesRef.current = minutes
    secondsRef.current = seconds
  }, [hours, minutes, seconds])

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        if (isCountdown) {
          // Countdown logic using refs for accurate values
          let h = hoursRef.current
          let m = minutesRef.current
          let s = secondsRef.current
          
          // Decrement by 1 second
          if (s > 0) {
            s--
          } else if (m > 0) {
            m--
            s = 59
          } else if (h > 0) {
            h--
            m = 59
            s = 59
          } else {
            // Timer complete
            setIsRunning(false)
            return
          }
          
          // Update all states at once
          setHours(h)
          setMinutes(m)
          setSeconds(s)
        } else {
          // Count up logic
          setSeconds((prev) => {
            if (prev === 59) {
              setMinutes((m) => {
                if (m === 59) {
                  setHours((h) => h + 1)
                  return 0
                }
                return m + 1
              })
              return 0
            }
            return prev + 1
          })
        }
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, isCountdown])

  const handleStart = () => {
    // Determine if we should count down or up
    const hasValue = hours > 0 || minutes > 0 || seconds > 0
    setIsCountdown(hasValue)
    setIsRunning(true)
  }

  const handlePause = () => setIsRunning(false)

  const handleReset = () => {
    setIsRunning(false)
    setHours(0)
    setMinutes(0)
    setSeconds(0)
    setIsCountdown(false)
  }

  const handleTimeChange = (value: string, setter: (val: number) => void, max: number) => {
    // Allow empty string or numbers only
    if (value === "") {
      setter(0)
      return
    }
    
    // Remove any non-numeric characters
    const numericValue = value.replace(/\D/g, '')
    const numValue = parseInt(numericValue, 10)
    
    if (!isNaN(numValue) && numValue >= 0 && numValue <= max) {
      setter(numValue)
    }
  }

  const handleInputFocus = (field: string) => {
    setEditingField(field)
  }

  const handleInputBlur = () => {
    setEditingField(null)
  }
  
  const getDisplayValue = (field: string, value: number) => {
    // While editing, show raw value (empty if 0)
    if (editingField === field) {
      return value === 0 ? "" : value.toString()
    }
    // When not editing, show formatted value with leading zero
    return formatTime(value)
  }

  const formatTime = (value: number) => value.toString().padStart(2, "0")

  return (
    <div className="flex flex-col items-center gap-8 p-8 border-4 border-primary bg-card shadow-[8px_8px_0px_0px_rgba(0,0,0,0.8)]">
      <h1 className="text-2xl md:text-4xl text-primary tracking-wider">TIMER</h1>

      <div className="flex items-center gap-4 text-4xl md:text-6xl text-foreground font-mono tracking-widest">
        <div className="flex flex-col items-center gap-2">
          <span className="text-primary text-xs md:text-sm">HR</span>
          <input
            type="text"
            inputMode="numeric"
            value={getDisplayValue("hours", hours)}
            onChange={(e) => handleTimeChange(e.target.value, setHours, 99)}
            onFocus={() => handleInputFocus("hours")}
            onBlur={handleInputBlur}
            disabled={isRunning}
            className="bg-secondary px-2 py-3 border-2 border-border w-[90px] md:w-[110px] text-center focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-100 disabled:cursor-default font-mono"
            placeholder="00"
          />
        </div>
        <span className="text-primary">:</span>
        <div className="flex flex-col items-center gap-2">
          <span className="text-primary text-xs md:text-sm">MIN</span>
          <input
            type="text"
            inputMode="numeric"
            value={getDisplayValue("minutes", minutes)}
            onChange={(e) => handleTimeChange(e.target.value, setMinutes, 59)}
            onFocus={() => handleInputFocus("minutes")}
            onBlur={handleInputBlur}
            disabled={isRunning}
            className="bg-secondary px-2 py-3 border-2 border-border w-[90px] md:w-[110px] text-center focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-100 disabled:cursor-default font-mono"
            placeholder="00"
          />
        </div>
        <span className="text-primary">:</span>
        <div className="flex flex-col items-center gap-2">
          <span className="text-primary text-xs md:text-sm">SEC</span>
          <input
            type="text"
            inputMode="numeric"
            value={getDisplayValue("seconds", seconds)}
            onChange={(e) => handleTimeChange(e.target.value, setSeconds, 59)}
            onFocus={() => handleInputFocus("seconds")}
            onBlur={handleInputBlur}
            disabled={isRunning}
            className="bg-secondary px-2 py-3 border-2 border-border w-[90px] md:w-[110px] text-center focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-100 disabled:cursor-default font-mono"
            placeholder="00"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {!isRunning ? (
          <Button
            onClick={handleStart}
            className="px-6 py-6 text-sm md:text-base bg-primary text-primary-foreground hover:bg-primary/90 border-2 border-primary shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] active:shadow-none transition-all"
          >
            START
          </Button>
        ) : (
          <Button
            onClick={handlePause}
            className="px-6 py-6 text-sm md:text-base bg-accent text-accent-foreground hover:bg-accent/90 border-2 border-accent shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] active:shadow-none transition-all"
          >
            PAUSE
          </Button>
        )}
        <Button
          onClick={handleReset}
          className="px-6 py-6 text-sm md:text-base bg-destructive text-destructive-foreground hover:bg-destructive/90 border-2 border-destructive shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] active:shadow-none transition-all"
        >
          RESET
        </Button>
      </div>
    </div>
  )
}
