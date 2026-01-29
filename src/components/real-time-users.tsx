"use client"

import { useState, useEffect } from "react"

export function RealTimeUsers() {
  const [activeUsers, setActiveUsers] = useState(0)

  useEffect(() => {
    // Initial random value
    setActiveUsers(Math.floor(Math.random() * 200) + 50)

    const interval = setInterval(() => {
      setActiveUsers((currentUsers) => {
        const change = Math.floor(Math.random() * 11) - 5 // -5 to +5
        const newUsers = currentUsers + change
        return newUsers > 0 ? newUsers : 0
      })
    }, 5000) // Refresh every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return <div className="text-2xl font-bold transition-all">{activeUsers}</div>
}
