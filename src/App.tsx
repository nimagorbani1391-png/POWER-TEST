import { useEffect, useRef, useState } from 'react'
import { Camera, Check, ChevronLeft, Play, Plus, RotateCcw, X } from 'lucide-react'

type Screen = 'home' | 'session'

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [reps, setReps] = useState(0)
  const [cameraState, setCameraState] = useState<'idle' | 'ready' | 'error'>('idle')
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => () => streamRef.current?.getTracks().forEach(track => track.stop()), [])

  async function startSession() {
    setReps(0)
    setScreen('session')
    setCameraState('idle')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setCameraState('ready')
    } catch {
      setCameraState('error')
    }
  }

  function finishSession() {
    streamRef.current?.getTracks().forEach(track => track.stop())
    streamRef.current = null
    setScreen('home')
    setCameraState('idle')
  }

  return (
    <main className="app">
      <header className="header">
        <a className="brand" href="#home" onClick={event => { event.preventDefault(); finishSession() }}>
          <span className="brand-mark">P</span><span>POWER TEST</span>
        </a>
        {screen === 'session' && <button className="icon-button" onClick={finishSession} aria-label="بستن تمرین"><X size={21}/></button>}
      </header>
      {screen === 'home' ? (
        <section className="home-screen">
          <div className="intro">
            <span className="eyebrow">شمارش هوشمند حرکات</span>
            <h1>تمرین کن.<br/><span>بشمار.</span></h1>
            <p>تمرکزت روی حرکت باشه؛ شمارش رو به ما بسپار.</p>
          </div>
          <div className="exercise-card">
            <div className="exercise-visual" aria-hidden="true">
              <svg viewBox="0 0 320 190">
                <path d="M22 157H298" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".22"/>
                <circle cx="91" cy="74" r="16" fill="currentColor"/>
                <path d="M108 86L155 106L211 100L250 127" stroke="currentColor" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                <path d="M154 106L132 145M211 100L229 146M250 127L278 151" stroke="currentColor" strokeWidth="11" strokeLinecap="round" fill="none"/>
                <path d="M119 92L75 119L47 145" stroke="currentColor" strokeWidth="10" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
            <div className="exercise-copy">
              <div><span className="exercise-label">حرکت فعلی</span><h2>شنا سوئدی</h2></div>
              <span className="exercise-tag">آماده شروع</span>
            </div>
          </div>
          <button className="primary-button" onClick={startSession}>
            <span className="button-icon"><Play size={20} fill="currentColor"/></span>
            شروع شمارش
            <ChevronLeft className="button-arrow" size={22}/>
          </button>
          <p className="helper"><Camera size={16}/> برای شروع، دسترسی دوربین لازم است.</p>
        </section>
      ) : (
        <section className="session-screen">
          <div className="session-heading"><span className="eyebrow">تمرین فعال</span><h1>شنا سوئدی</h1></div>
          <div className="camera-frame">
            <video ref={videoRef} autoPlay muted playsInline />
            {cameraState === 'idle' && <div className="camera-message"><Camera size={30}/><span>در حال اتصال به دوربین…</span></div>}
            {cameraState === 'error' && <div className="camera-message"><Camera size={30}/><span>دسترسی دوربین فعال نشد</span><small>مجوز دوربین مرورگر را بررسی کن.</small></div>}
            {cameraState === 'ready' && <span className="camera-status"><i/> دوربین روشن</span>}
          </div>
          <div className="counter-panel">
            <span className="counter-label">تعداد تکرار</span>
            <strong className="counter-value">{reps.toLocaleString('fa-IR')}</strong>
            <div className="counter-actions">
              <button className="undo-button" onClick={() => setReps(value => Math.max(0, value - 1))} aria-label="کم کردن یک تکرار"><RotateCcw size={19}/></button>
              <button className="add-button" onClick={() => setReps(value => value + 1)}><Plus size={22}/> ثبت تکرار</button>
            </div>
          </div>
          <button className="finish-button" onClick={finishSession}><Check size={19}/> پایان تمرین</button>
          <p className="session-note">شمارنده فعلی برای آزمایش رابط کاربری دستی است؛ تشخیص خودکار حرکت هنوز به مدل بینایی ماشین نیاز دارد.</p>
        </section>
      )}
    </main>
  )
}