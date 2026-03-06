"use client"

import { useRef, useEffect } from "react"

export default function UniverseBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasDimensions()
    window.addEventListener("resize", setCanvasDimensions)

    // Particle class
    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      opacity: number
      pulseDirection: number
      pulseSpeed: number
      maxSize: number
      minSize: number
      connectionRadius: number
      isXParticle: boolean
      rotation: number
      rotationSpeed: number
      xSize: number

      constructor(isXParticle = false) {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.5
        this.maxSize = this.size + Math.random() * 1.5
        this.minSize = Math.max(0.5, this.size - Math.random() * 0.5)
        this.speedX = (Math.random() - 0.5) * 0.3
        this.speedY = (Math.random() - 0.5) * 0.3
        this.pulseDirection = Math.random() > 0.5 ? 1 : -1
        this.pulseSpeed = Math.random() * 0.02 + 0.01
        this.opacity = Math.random() * 0.6 + 0.4 // Increased opacity
        this.connectionRadius = Math.random() * 100 + 50
        this.isXParticle = isXParticle
        this.rotation = Math.random() * Math.PI * 2
        this.rotationSpeed = (Math.random() - 0.5) * 0.02
        this.xSize = Math.random() * 5 + 4 // Larger X particles

        // Use the EntangledX colors with some variations
        const colors = [
          "255, 255, 255", // White
          "76, 175, 80", // Green
          "244, 67, 54", // Red
        ]
        this.color = colors[Math.floor(Math.random() * colors.length)]
      }

      update() {
        // Move particles
        this.x += this.speedX
        this.y += this.speedY

        // Rotate X particles
        if (this.isXParticle) {
          this.rotation += this.rotationSpeed
        }

        // Pulse size for regular particles
        if (!this.isXParticle) {
          this.size += this.pulseDirection * this.pulseSpeed
          if (this.size > this.maxSize || this.size < this.minSize) {
            this.pulseDirection *= -1
          }
        }

        // Wrap around edges
        if (this.x > canvas.width) this.x = 0
        else if (this.x < 0) this.x = canvas.width
        if (this.y > canvas.height) this.y = 0
        else if (this.y < 0) this.y = canvas.height
      }

      draw() {
        if (!ctx) return

        if (this.isXParticle) {
          // Draw X particle with higher visibility
          ctx.save()
          ctx.translate(this.x, this.y)
          ctx.rotate(this.rotation)

          const lineWidth = this.xSize / 2.5 // Thicker lines

          ctx.strokeStyle = `rgba(${this.color}, ${this.opacity * 2})` // Increased brightness
          ctx.lineWidth = lineWidth
          ctx.lineCap = "round"

          // Draw X shape
          ctx.beginPath()
          ctx.moveTo(-this.xSize, -this.xSize)
          ctx.lineTo(this.xSize, this.xSize)
          ctx.stroke()

          ctx.beginPath()
          ctx.moveTo(this.xSize, -this.xSize)
          ctx.lineTo(-this.xSize, this.xSize)
          ctx.stroke()

          ctx.restore()
        } else {
          // Draw glow effect for regular particles with higher visibility
          const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2.5)
          gradient.addColorStop(0, `rgba(${this.color}, ${this.opacity * 1.5})`) // Brighter center
          gradient.addColorStop(1, `rgba(${this.color}, 0)`)

          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2)
          ctx.fill()

          // Draw particle core with higher brightness
          ctx.fillStyle = `rgba(${this.color}, ${this.opacity + 0.4})`
          ctx.beginPath()
          ctx.arc(this.x, this.y, this.size * 1.2, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    // Create particles
    const particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000))
    const xParticleCount = Math.min(100, Math.floor((canvas.width * canvas.height) / 6000)) // More X particles
    const particles: Particle[] = []

    // Create regular particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(false))
    }

    // Create X particles
    for (let i = 0; i < xParticleCount; i++) {
      particles.push(new Particle(true))
    }

    // Connect particles with lines if they're close enough
    function connectParticles() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)
          const maxDistance = particles[i].connectionRadius

          if (distance < maxDistance) {
            if (!ctx) return

            // Create gradient line with higher opacity
            const gradient = ctx.createLinearGradient(particles[i].x, particles[i].y, particles[j].x, particles[j].y)

            gradient.addColorStop(0, `rgba(${particles[i].color}, ${0.3 * (1 - distance / maxDistance)})`) // Higher opacity
            gradient.addColorStop(1, `rgba(${particles[j].color}, ${0.3 * (1 - distance / maxDistance)})`) // Higher opacity

            ctx.beginPath()
            ctx.strokeStyle = gradient
            ctx.lineWidth = 0.8 * (1 - distance / maxDistance) // Thicker lines
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
    }

    // Create stars in the background
    const stars: { x: number; y: number; size: number; opacity: number }[] = []
    const starCount = 200

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1 + 0.1,
        opacity: Math.random() * 0.8 + 0.2,
      })
    }

    function drawStars() {
      if (!ctx) return

      for (const star of stars) {
        const flickerAmount = Math.random() * 0.2
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * (0.8 + flickerAmount)})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Create gradient background
    function drawGradientBackground() {
      if (!ctx) return

      // Create a few gradient areas
      const gradients = [
        {
          x: canvas.width * 0.2,
          y: canvas.height * 0.2,
          radius: canvas.width * 0.4,
          color: [76, 175, 80, 0.04], // Green
        },
        {
          x: canvas.width * 0.8,
          y: canvas.height * 0.8,
          radius: canvas.width * 0.4,
          color: [244, 67, 54, 0.04], // Red
        },
        {
          x: canvas.width * 0.5,
          y: canvas.height * 0.5,
          radius: canvas.width * 0.6,
          color: [30, 30, 30, 0.05], // Dark gray
        },
      ]

      for (const g of gradients) {
        const gradient = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.radius)

        gradient.addColorStop(0, `rgba(${g.color[0]}, ${g.color[1]}, ${g.color[2]}, ${g.color[3] * 2})`)
        gradient.addColorStop(1, `rgba(${g.color[0]}, ${g.color[1]}, ${g.color[2]}, 0)`)

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(g.x, g.y, g.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Mouse interaction
    const mouse = {
      x: undefined as number | undefined,
      y: undefined as number | undefined,
      radius: 150,
    }

    canvas.addEventListener("mousemove", (event) => {
      mouse.x = event.x
      mouse.y = event.y
    })

    canvas.addEventListener("mouseout", () => {
      mouse.x = undefined
      mouse.y = undefined
    })

    // Animation loop
    let animationFrame: number
    let lastTime = 0
    const fps = 60
    const interval = 1000 / fps

    function animate(timestamp: number) {
      const deltaTime = timestamp - lastTime

      if (deltaTime >= interval) {
        if (!ctx || !canvas) return

        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Draw background elements
        drawGradientBackground()
        drawStars()

        // Update and draw particles
        for (const particle of particles) {
          // Mouse interaction
          if (mouse.x !== undefined && mouse.y !== undefined) {
            const dx = particle.x - mouse.x
            const dy = particle.y - mouse.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < mouse.radius) {
              const angle = Math.atan2(dy, dx)
              const force = (mouse.radius - distance) / mouse.radius

              particle.x += Math.cos(angle) * force * 2
              particle.y += Math.sin(angle) * force * 2
            }
          }

          particle.update()
          particle.draw()
        }

        connectParticles()
        lastTime = timestamp - (deltaTime % interval)
      }

      animationFrame = requestAnimationFrame(animate)
    }

    animate(0)

    // Cleanup
    return () => {
      window.removeEventListener("resize", setCanvasDimensions)
      canvas.removeEventListener("mousemove", () => {})
      canvas.removeEventListener("mouseout", () => {})
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      style={{
        background: "radial-gradient(circle at center, #0a0a0a 0%, #000000 100%)",
      }}
    />
  )
}

