import { useEffect, useState } from 'react'

const tokyoTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Tokyo',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

function formatTokyoTime() {
  return tokyoTimeFormatter.format(new Date())
}

export function useTokyoTime() {
  const [time, setTime] = useState(formatTokyoTime)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(formatTokyoTime())
    }, 15_000)
    return () => window.clearInterval(interval)
  }, [])

  return time
}
