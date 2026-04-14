import { useEffect, useRef } from 'react'

export default function StarBackground() {
  const layer1 = useRef(null)
  const layer2 = useRef(null)

  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 42
      const y = (event.clientY / window.innerHeight - 0.5) * 42
      if (layer1.current) layer1.current.style.transform = `translate(${x}px, ${y}px)`
      if (layer2.current) layer2.current.style.transform = `translate(${-x * 0.8}px, ${-y * 0.8}px)`
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div ref={layer1} className="star-layer absolute inset-0 opacity-80 transition-transform duration-100" />
      <div ref={layer2} className="star-layer absolute inset-0 opacity-40 transition-transform duration-100" />
    </div>
  )
}
