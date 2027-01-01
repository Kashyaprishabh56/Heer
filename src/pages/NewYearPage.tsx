import React, { useState, useEffect, useRef } from 'react'
import { Heart, Sparkles, Star, Gift, ArrowRight, Zap, ChevronLeft, ChevronRight } from 'lucide-react'
import { media, navItems, type SitePage } from '../data'
import { PetalField } from '../components/PetalField'

type NewYearPageProps = {
  navigate: (page: SitePage) => void
}

const ZODIAC = [
  { m: 'Jan', s: '♑', n: 'Capricorn' },
  { m: 'Feb', s: '♒', n: 'Aquarius' },
  { m: 'Mar', s: '♓', n: 'Pisces' },
  { m: 'Apr', s: '♈', n: 'Aries' },
  { m: 'May', s: '♉', n: 'Taurus' },
  { m: 'Jun', s: '♊', n: 'Gemini' },
  { m: 'Jul', s: '♋', n: 'Cancer' },
  { m: 'Aug', s: '♌', n: 'Leo' },
  { m: 'Sep', s: '♍', n: 'Virgo' },
  { m: 'Oct', s: '♎', n: 'Libra' },
  { m: 'Nov', s: '♏', n: 'Scorpio' },
  { m: 'Dec', s: '♐', n: 'Sagittarius' },
]

const MOMENTS = [
  { m: 'Jan', z: ZODIAC[0], t: 'First "hello" in the game lobby', i: Sparkles },
  { m: 'Feb', z: ZODIAC[1], t: 'Spider-Man joke that started it all', i: Zap },
  { m: 'Mar', z: ZODIAC[2], t: 'Late night calls that never ended', i: Star },
  { m: 'Apr', z: ZODIAC[3], t: 'Kolkata scooty rides & pav bhaji', i: Heart },
  { m: 'May', z: ZODIAC[4], t: 'Balwant paranthes & Sarojini shopping', i: Gift },
  { m: 'Jun', z: ZODIAC[5], t: 'Hospital visits & care that melted me', i: Sparkles },
  { m: 'Jul', z: ZODIAC[6], t: 'First "I love you" whispered', i: Heart },
  { m: 'Aug', z: ZODIAC[7], t: 'Period care & realizing how blessed I am', i: Star },
  { m: 'Sep', z: ZODIAC[8], t: 'Proposal night - you said YES!', i: Gift },
  { m: 'Oct', z: ZODIAC[9], t: 'Dreaming of our little home together', i: Sparkles },
  { m: 'Nov', z: ZODIAC[10], t: 'Morning chai & weekend plans', i: Heart },
  { m: 'Dec', z: ZODIAC[11], t: 'This moment - us, forever', i: Star },
]

const RESOLUTIONS = [
  'Love you more fiercely than yesterday, every single day',
  'Be your calm in every storm, your joy in every moment',
  'Build the home we dream of - brick by brick, laugh by laugh',
  'Never let a day pass without telling you how much you mean',
  'Choose us, always - through easy and hard, near and far',
]

const PROMISES = [
  'Your happiness will always be my first priority',
  'I will listen - really listen - to every word you say',
  'I will hold your hand through every chapter ahead',
  'I will be the reason you smile, even on the hardest days',
  'I will love you in ways that have no words, only feelings',
]

export function NewYearPage({ navigate }: NewYearPageProps) {
  const [showCountdown, setShowCountdown] = useState(false)
  const [showMoments, setShowMoments] = useState(false)
  const [showResolutions, setShowResolutions] = useState(false)
  const [showPromises, setShowPromises] = useState(false)
  const [showFinal, setShowFinal] = useState(false)
  const [currentMoment, setCurrentMoment] = useState(0)
  
  // Fireworks state
  const [fireworks, setFireworks] = useState<Array<{x:number,y:number,id:number,life:number}>>([])
  const [particles, setParticles] = useState<Array<{x:number,y:number,vx:number,vy:number,life:number,color:string,size:number,id:number}>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<number>(0)
  const pidRef = useRef(0)
  const fidRef = useRef(0)

  // Countdown
  const [countdown, setCountdown] = useState({d:0,h:0,m:0,s:0})
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const ny = new Date(now.getFullYear()+1, 0, 1)
      const diff = ny.getTime() - now.getTime()
      if (diff > 0) {
        setCountdown({
          d: Math.floor(diff/864e5),
          h: Math.floor(diff%864e5/36e5),
          m: Math.floor(diff%36e5/6e4),
          s: Math.floor(diff%6e4/1e3)
        })
      }
    }
    tick()
    const iv = setInterval(tick, 1000)
    return () => clearInterval(iv)
  }, [])

  // Canvas animation loop
  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')!
    const resize = () => {
      const dpr = devicePixelRatio || 1
      c.width = innerWidth * dpr
      c.height = innerHeight * dpr
      c.style.width = innerWidth + 'px'
      c.style.height = innerHeight + 'px'
      ctx.scale(dpr, dpr)
    }
    resize()
    addEventListener('resize', resize)
    const colors = ['#f4c6b8','#fff8f0','#ffd9c2','#facfc8','#711b39','#f8e8eb','#ffb3a7']
    const loop = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2)
        ctx.fillStyle = p.color + (Math.floor(p.life*255).toString(16).padStart(2,'0'))
        ctx.fill()
      })
      fireworks.forEach(f => {
        const prog = 1 - f.life
        for (let i=0;i<16;i++) {
          const ang = i/16*Math.PI*2
          const r = prog*(40+Math.random()*60)
          const x = f.x + Math.cos(ang)*r
          const y = f.y + Math.sin(ang)*r
          const sz = (1-prog)*4+1
          ctx.beginPath()
          ctx.arc(x, y, sz, 0, Math.PI*2)
          ctx.fillStyle = colors[Math.floor(Math.random()*colors.length)] + Math.floor(f.life*200).toString(16).padStart(2,'0')
          ctx.fill()
        }
      })
      setParticles(p => p.map(p=>({...p, x:p.x+p.vx, y:p.y+p.vy, vy:p.vy+0.015, vx:p.vx*0.995, life:p.life-0.004})).filter(p=>p.life>0))
      setFireworks(f => f.map(f=>({...f, life:f.life-0.02})).filter(f=>f.life>0))
      animRef.current = requestAnimationFrame(loop)
    }
    loop()
    return () => { removeEventListener('resize', resize); cancelAnimationFrame(animRef.current) }
  }, [])

  // Ambient particles
  useEffect(() => {
    const iv = setInterval(() => {
      setParticles(p => [...p.slice(-100), {
        x: Math.random()*innerWidth, y: innerHeight+20,
        vx: (Math.random()-0.5)*0.4, vy: -0.4-Math.random()*0.4,
        life: 1, color: ['#f4c6b8','#fff8f0','#ffd9c2','#facfc8'][Math.floor(Math.random()*4)],
        size: 2+Math.random()*3, id: pidRef.current++
      }])
    }, 200)
    return () => clearInterval(iv)
  }, [])

  // AUTO FIREWORKS - starts immediately, every 10s
  useEffect(() => {
    const launch = () => {
      const count = 5 + Math.floor(Math.random()*4)
      for (let i=0;i<count;i++) {
        setTimeout(() => {
          const x = 0.1*innerWidth + Math.random()*0.8*innerWidth
          const y = 0.15*innerHeight + Math.random()*0.5*innerHeight
          // 1
          setFireworks(f => [...f.slice(-10), {x,y,id:fidRef.current++,life:1}])
          for (let j=0;j<60;j++) {
            const ang = j/60*Math.PI*2
            const sp = 5+Math.random()*6
            setParticles(p => [...p.slice(-300), {x,y, vx:Math.cos(ang)*sp, vy:Math.sin(ang)*sp-5, life:1,
              color:['#f4c6b8','#fff8f0','#ffd9c2','#facfc8','#711b39','#ffb3a7','#ffe1d8','#f8e8eb'][Math.floor(Math.random()*8)],
              size:4+Math.random()*8, id:pidRef.current++}])
          }
          // 2
          setTimeout(() => {
            for (let j=0;j<35;j++) {
              const ang = j/35*Math.PI*2+Math.PI/35
              const sp = 3+Math.random()*4
              setParticles(p => [...p.slice(-300), {x,y, vx:Math.cos(ang)*sp, vy:Math.sin(ang)*sp-3, life:0.9,
                color:['#f4c6b8','#fff8f0','#facfc8','#ffd9c2'][Math.floor(Math.random()*4)],
                size:3+Math.random()*5, id:pidRef.current++}])
            }
          }, 100)
          // 3
          setTimeout(() => {
            for (let j=0;j<20;j++) {
              const ang = j/20*Math.PI*2+Math.PI/20
              const sp = 1.5+Math.random()*2
              setParticles(p => [...p.slice(-300), {x,y, vx:Math.cos(ang)*sp, vy:Math.sin(ang)*sp-1, life:0.6,
                color:['#fff8f0','#ffe1d8','#f4c6b8'][Math.floor(Math.random()*3)],
                size:2+Math.random()*3, id:pidRef.current++}])
            }
          }, 200)
        }, i*150)
      }
    }
    // Start immediately
    const t0 = setTimeout(launch, 500)
    const iv = setInterval(launch, 10000)
    return () => { clearTimeout(t0); clearInterval(iv) }
  }, [])

  // Entrance animations
  useEffect(() => {
    const ts = [
      setTimeout(()=>setShowCountdown(true), 600),
      setTimeout(()=>setShowMoments(true), 1800),
      setTimeout(()=>setShowResolutions(true), 3000),
      setTimeout(()=>setShowPromises(true), 4200),
      setTimeout(()=>setShowFinal(true), 5400),
    ]
    return () => ts.forEach(clearTimeout)
  }, [])

  // Auto-advance carousel - interval only updates state
  const currentMomentRef = useRef(currentMoment)
  currentMomentRef.current = currentMoment
  const intervalStartedRef = useRef(false)

  useEffect(() => {
    if (!showMoments || intervalStartedRef.current) return
    intervalStartedRef.current = true
    
    const iv = setInterval(() => {
      const next = (currentMomentRef.current + 1) % MOMENTS.length
      setCurrentMoment(next)
    }, 5000)
    
    return () => {
      clearInterval(iv)
      intervalStartedRef.current = false
    }
  }, [showMoments])

  // Separate effect: scroll when currentMoment changes (DOM is guaranteed updated)
  useEffect(() => {
    if (!showMoments) return
    const tr = trackRef.current
    const act = tr?.querySelector('.ny-mom.active')
    if (tr && act) {
      const trR = tr.getBoundingClientRect()
      const acR = act.getBoundingClientRect()
      tr.scrollTo({ left: tr.scrollLeft + (acR.left - trR.left) - (trR.width - acR.width) / 2, behavior: 'smooth' })
    }
  }, [currentMoment, showMoments])

  const scrollTo = (i:number) => {
    setCurrentMoment(i)
  }

  return (
    <section className="ny-page">
      <PetalField variant="cream" />
      <canvas ref={canvasRef} className="ny-canvas" aria-hidden="true" />
      <div className="ny-content">
        <header className="ny-hero">
          <div className="ny-badge-wrap"><span className="ny-badge"><Sparkles size={14}/> Happy New Year, Heer <Sparkles size={14}/></span></div>
          <h1 className="ny-title"><span>Welcome to</span><br/><span className="ny-highlight">Our New Year</span><br/><span>Together</span></h1>
          <p className="ny-sub">Every moment this year led me to you. Here's to forever.</p>
          <div className="ny-countdown" role="timer">
            <div className="ny-cd-label">Next New Year in</div>
            <div className="ny-cd-units">
              <div className="ny-cd-unit"><span className="ny-cd-val">{countdown.d}</span><span className="ny-cd-lbl">Days</span></div>
              <span>:</span>
              <div className="ny-cd-unit"><span className="ny-cd-val">{countdown.h.toString().padStart(2,'0')}</span><span className="ny-cd-lbl">Hours</span></div>
              <span>:</span>
              <div className="ny-cd-unit"><span className="ny-cd-val">{countdown.m.toString().padStart(2,'0')}</span><span className="ny-cd-lbl">Mins</span></div>
              <span>:</span>
              <div className="ny-cd-unit"><span className="ny-cd-val">{countdown.s.toString().padStart(2,'0')}</span><span className="ny-cd-lbl">Secs</span></div>
            </div>
          </div>
          <div className="ny-cta">
            <button className="ny-btn ny-btn-pri" onClick={()=>navigate('memories')}><Heart size={18}/> Begin Our Forever <ArrowRight size={18}/></button>
            <button className="ny-btn ny-btn-sec" onClick={()=>navigate('diary')}>Read My Diary First</button>
          </div>
        </header>

        <section className="ny-moments" style={{opacity:showMoments?1:0, transform:showMoments?'translateY(0)':'translateY(3rem)'}}>
          <div className="ny-head"><p className="eyebrow">Our Year in Moments</p><h2>12 months. 12 memories. One us.</h2></div>
          <div className="ny-track" ref={trackRef} role="list">
            {MOMENTS.map((x,i)=>(<article key={x.m} className={`ny-mom ${i===currentMoment?'active':''}`} role="listitem" style={{transitionDelay:i*100+'ms'}}>
              <div className="ny-zod"><span className="ny-zod-sym">{x.z.s}</span><span className="ny-zod-name">{x.z.n}</span></div>
              <div className="ny-mon">{x.m}</div>
              <div className="ny-icn"><x.i size={28} /></div>
              <p className="ny-txt">{x.t}</p>
              {i===currentMoment && <div className="ny-glow"/>}
            </article>))}
          </div>
          <div className="ny-nav">
            <button className="ny-navb" onClick={()=>scrollTo((currentMoment-1+MOMENTS.length)%MOMENTS.length)}><ChevronLeft size={20}/></button>
            <div className="ny-dots">{MOMENTS.map((_,i)=>(<button key={i} className={`ny-dot ${i===currentMoment?'active':''}`} onClick={()=>scrollTo(i)}/>))}</div>
            <button className="ny-navb" onClick={()=>scrollTo((currentMoment+1)%MOMENTS.length)}><ChevronRight size={20}/></button>
          </div>
        </section>

        <section className="ny-res" style={{opacity:showResolutions?1:0, transform:showResolutions?'translateY(0)':'translateY(3rem)'}}>
          <div className="ny-head"><p className="eyebrow">My Resolutions for Us</p><h2>Promises I make to you this year</h2></div>
          <div className="ny-res-grid">
            {RESOLUTIONS.map((r,i)=>(<article key={i} className="ny-res" style={{transitionDelay:i*120+'ms'}}><span className="ny-res-num">{String(i+1).padStart(2,'0')}</span><p>{r}</p><div className="ny-res-line"/></article>))}
          </div>
        </section>

        <section className="ny-prom" style={{opacity:showPromises?1:0, transform:showPromises?'translateY(0)':'translateY(3rem)'}}>
          <div className="ny-head"><p className="eyebrow">Forever Promises</p><h2>What will never change</h2></div>
          <div className="ny-prom-list">
            {PROMISES.map((p,i)=>(<div key={i} className="ny-pr" style={{transitionDelay:i*150+'ms'}}><div className="ny-pr-bul"><Heart size={14} fill="currentColor"/></div><p>{p}</p></div>))}
          </div>
        </section>

        <footer className="ny-fin" style={{opacity:showFinal?1:0, transform:showFinal?'translateY(0)':'translateY(3rem)'}}>
          <div className="ny-heart"><Heart size={48} fill="currentColor"/></div>
          <h2 className="ny-fin-title">Heer, <em>happy new year.</em></h2>
          <p className="ny-fin-msg">This isn't just another year passing. It's another year of <strong>us</strong> — growing, laughing, dreaming, and choosing each other every single day.</p>
          <p className="ny-fin-msg">You are my favorite hello, my hardest goodbye, and my forever yes.</p>
          <div className="ny-sig"><span>Hamesha tumhara,</span><span className="ny-sig-name">Me</span></div>
          <div className="ny-year"><span>2026</span><span className="ny-arr">→</span><span className="ny-inf">∞</span></div>
        </footer>
      </div>
    </section>
  )
}