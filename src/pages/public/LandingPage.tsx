import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, CheckCircle2, Navigation, Activity, ShieldAlert, Cpu } from 'lucide-react'

// Define the text sections that will transition as the user scrolls
interface TextSection {
  title: string
  subtitle: string
  body: string
  start: number // scroll fraction start (0 to 1)
  end: number   // scroll fraction end (0 to 1)
  tag?: string
  features?: string[]
}

const SECTIONS: TextSection[] = [
  {
    tag: 'FLEETSMART OS',
    title: 'THE INTELLIGENT LOGISTICS ENGINE',
    subtitle: 'India-First Trucking ERP and Telematics System',
    body: 'Say goodbye to scattered files, unverified e-way bills, and unaccounted fuel expenses. FleetSmart consolidates live tracking, dispatch boards, digital billing, compliance registry updates, and financial audits into a unified dark-mode workspace.',
    start: 0.0,
    end: 0.18,
    features: ['Real-time GPS Tracking', 'FASTag Toll Integration', 'NIC e-Way Bill Auto-Sync']
  },
  {
    tag: 'LIVE TELEMATICS',
    title: 'REAL-TIME TRACKING & FUEL AUDIT',
    subtitle: 'Eliminate Fuel Pilferage. Maximize Route Yields.',
    body: 'Track your fleet with sub-second GPS refresh frequencies. Our AI analytics engine analyzes fuel level graphs dynamically to catch fuel theft and matches routes against historical KMPL baselines instantly.',
    start: 0.25,
    end: 0.43,
    features: ['Weekly Fuel Spend Graphs', 'Sub-second GPS Map Refreshes', 'Pilferage Detection Logs']
  },
  {
    tag: 'OPERATIONS',
    title: 'KANBAN DISPATCH & DOCUMENT VAULT',
    subtitle: 'Streamline Shipments. Secure Compliance.',
    body: 'Transition from route planning to active deliveries with our interactive draggable board. Keep your fleet compliant with centralized fitness certificates, national permits, and driver medical files in a secure vault.',
    start: 0.50,
    end: 0.68,
    features: ['Draggable Board View', 'Vahan Document Auto-Sync', 'Digital Lorry Receipts (LR)']
  },
  {
    tag: 'FINANCIAL CONTROL',
    title: 'P&L AUDITING & RECONCILIATIONS',
    subtitle: 'Achieve absolute control over cash flow projections.',
    body: 'Audit profitability with truck-by-truck yield lists. Reconcile customer collections through bank-verified UTR checks and forecast inflows vs outflows over 30/60/90 days with Recharts analytics.',
    start: 0.75,
    end: 0.88,
    features: ['AreaChart Cash Projections', 'Customer Outstanding Tracker', 'UTR Bank Reconciliations']
  },
  {
    tag: 'LAUNCH WORKSPACE',
    title: 'OPTIMIZE YOUR FLEET OPERATIONS TODAY',
    subtitle: 'Modern logistics infrastructure, built for performance.',
    body: 'Deploy FleetSmart OS across your branch networks, integrate Vahan APIs, and enable real-time tracking for your logistics clients today.',
    start: 0.93,
    end: 1.0
  }
]

export default function LandingPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [scrollFraction, setScrollFraction] = useState(0)
  const [currentFrame, setCurrentFrame] = useState(1)

  const totalFrames = 81

  // 1. Preload all images in the sequence when mounting
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = []
    let loadedCount = 0

    const handleImageLoad = () => {
      loadedCount++
      setLoadingProgress(Math.floor((loadedCount / totalFrames) * 100))
      if (loadedCount === totalFrames) {
        imagesRef.current = loadedImages
        setImagesLoaded(true)
        // Draw the initial frame once images are loaded
        drawFrame(0)
      }
    }

    const handleImageError = (e: any) => {
      console.error('Failed to load image frame', e)
      // Count it anyway to prevent getting stuck
      handleImageLoad()
    }

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image()
      // Naming convention matching extracted files: ezgif-frame-001.jpg
      const frameNum = i.toString().padStart(3, '0')
      img.src = `/scroll-sequence/ezgif-frame-${frameNum}.jpg`
      img.onload = handleImageLoad
      img.onerror = handleImageError
      loadedImages.push(img)
    }
  }, [])

  // 2. Responsive Canvas drawing function
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current
    if (!canvas || !imagesRef.current[index]) return
    
    const context = canvas.getContext('2d')
    if (!context) return

    const image = imagesRef.current[index]
    
    // Scale canvas resolution to match container physical layout
    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    context.scale(dpr, dpr)

    // Implement object-fit: cover positioning logic
    const imgWidth = image.width
    const imgHeight = image.height
    const canvasWidth = rect.width
    const canvasHeight = rect.height
    
    const imgRatio = imgWidth / imgHeight
    const canvasRatio = canvasWidth / canvasHeight
    
    let drawWidth = canvasWidth
    let drawHeight = canvasHeight
    let offsetX = 0
    let offsetY = 0
    
    if (canvasRatio > imgRatio) {
      drawHeight = canvasWidth / imgRatio
      offsetY = (canvasHeight - drawHeight) / 2
    } else {
      drawWidth = canvasHeight * imgRatio
      offsetX = (canvasWidth - drawWidth) / 2
    }

    context.clearRect(0, 0, canvasWidth, canvasHeight)
    
    // Apply a dark monochromatic overlay filter directly to the canvas rendering
    context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight)
    
    // Draw semi-translucent dark vignette
    const gradient = context.createRadialGradient(
      canvasWidth / 2, canvasHeight / 2, 10,
      canvasWidth / 2, canvasHeight / 2, Math.max(canvasWidth, canvasHeight) * 0.8
    )
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0.45)')
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.95)')
    context.fillStyle = gradient
    context.fillRect(0, 0, canvasWidth, canvasHeight)
  }

  // 3. Handle scroll positions and update canvas drawings
  useEffect(() => {
    const handleScroll = () => {
      if (!imagesLoaded) return
      
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const winHeight = window.innerHeight
      const maxScroll = docHeight - winHeight
      
      if (maxScroll <= 0) return

      const fraction = scrollTop / maxScroll
      setScrollFraction(fraction)

      // Map fraction to frames (0 to 80)
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(fraction * totalFrames))
      )
      setCurrentFrame(frameIndex + 1)
      
      requestAnimationFrame(() => drawFrame(frameIndex))
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [imagesLoaded])

  // 4. Calculate opacity for sections using linear interpolation
  const getSectionOpacity = (section: TextSection) => {
    const margin = 0.04 // Fade margin
    const startFadeIn = section.start - margin
    const endFadeOut = section.end + margin

    if (scrollFraction < startFadeIn || scrollFraction > endFadeOut) return 0
    if (scrollFraction >= section.start && scrollFraction <= section.end) return 1

    if (scrollFraction < section.start) {
      // Fading In
      return (scrollFraction - startFadeIn) / margin
    } else {
      // Fading Out
      return (endFadeOut - scrollFraction) / margin
    }
  }

  return (
    <div className="relative bg-black min-h-screen text-white font-sans overflow-x-hidden select-none">
      
      {/* 1. Full-screen Video Scroll Canvas Background */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full block object-cover"
        />
      </div>

      {/* 2. Floating Header Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/[0.04] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
            <Cpu className="w-3.5 h-3.5 text-black" />
          </div>
          <span className="font-heading font-extrabold text-sm tracking-widest text-white">FLEETSMART OS</span>
        </div>
        <Link 
          to="/dashboard"
          className="px-4 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-bold rounded-sm transition-all flex items-center gap-1"
        >
          Launch Console <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </header>

      {/* 3. Loader State */}
      {!imagesLoaded && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="w-6 h-6 text-white animate-pulse" />
            <span className="font-heading font-black text-lg tracking-widest">FLEETSMART</span>
          </div>
          <div className="w-64 h-1 bg-zinc-800 rounded-full overflow-hidden border border-zinc-700/50">
            <div 
              className="h-full bg-white transition-all duration-100 ease-out"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
          <p className="text-[10px] text-text-muted font-mono uppercase tracking-wider">
            Preloading Assets ({loadingProgress}%)
          </p>
        </div>
      )}

      {/* 4. Scrolling Sections (Container height determines scroll speed) */}
      <div 
        ref={containerRef}
        className="relative z-10"
        style={{ height: '550vh' }} // Height to pace the 81-frame scroll animation
      >
        
        {/* Fixed Center-Right Text Overlay */}
        <div className="fixed inset-0 w-full h-full flex items-start pt-[14vh] md:pt-[18vh] lg:pt-[24vh] justify-center lg:justify-start px-6 md:px-20 lg:px-32 pointer-events-none z-20">
          <div className="max-w-2xl w-full">
            {SECTIONS.map((section, idx) => {
              const opacity = getSectionOpacity(section)
              const transform = `translateY(${(1 - opacity) * 15}px)`
              const isLast = idx === SECTIONS.length - 1

              return (
                <div
                  key={idx}
                  className="absolute transition-all duration-75 ease-out select-text pointer-events-auto"
                  style={{
                    opacity,
                    transform,
                    visibility: opacity > 0 ? 'visible' : 'hidden',
                  }}
                >
                  {/* Section Tag */}
                  {section.tag && (
                    <span className="inline-block px-2.5 py-1 rounded bg-white/10 text-white border border-white/20 text-[9px] font-extrabold uppercase tracking-widest mb-4 font-mono shadow-md">
                      {section.tag}
                    </span>
                  )}
                  
                  {/* Heavy Typography Title */}
                  <h2 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none text-white tracking-tighter uppercase">
                    {section.title}
                  </h2>

                  {/* Subtitle */}
                  <h3 className="text-lg md:text-xl font-medium text-white/95 mt-4 tracking-wide font-sans">
                    {section.subtitle}
                  </h3>

                  {/* Body description */}
                  <p className="text-xs md:text-sm text-text-muted mt-4 leading-relaxed max-w-lg font-sans">
                    {section.body}
                  </p>

                  {/* Feature Lists */}
                  {section.features && (
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
                      {section.features.map((feat, fi) => (
                        <div key={fi} className="flex items-center gap-2 text-xs font-semibold text-white/90">
                          <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Buttons / Actions */}
                  <div className="mt-8 flex flex-wrap gap-4">
                    {isLast ? (
                      <Link
                        to="/dashboard"
                        className="px-6 py-3 bg-white text-black hover:bg-zinc-200 text-xs font-black uppercase tracking-widest rounded-sm transition-all flex items-center gap-2 shadow-lg"
                      >
                        Enter System Console <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : idx === 0 ? (
                      <Link
                        to="/dashboard"
                        className="px-5 py-2.5 bg-white text-black hover:bg-zinc-200 text-xs font-bold rounded-sm transition-all flex items-center gap-1.5 shadow-md"
                      >
                        Go to Dashboard <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : null}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Floating Scroll Indicator (Visible only at the top of page) */}
        <div 
          className="fixed bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-35 transition-all duration-300 pointer-events-none"
          style={{ opacity: scrollFraction > 0.05 ? 0 : 0.75 }}
        >
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-text-muted font-mono">
            Scroll to Navigate
          </span>
          <div className="w-6 h-10 border-2 border-zinc-700 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-2.5 bg-white rounded-full animate-bounce" />
          </div>
        </div>



      </div>
    </div>
  )
}
