import React, { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { mountGame } from './game.js'

function CafeMarlow() {
  const canvas = useRef(null)
  useEffect(() => mountGame(canvas.current), [])
  return <canvas ref={canvas} aria-label="Café Marlow. Choose a drink with keys 1 through 4, serve with Q W E. Space pauses." />
}

createRoot(document.getElementById('root')).render(<CafeMarlow />)
