import { useEffect, useRef, useState } from 'react'
import { Camera, ChevronLeft, Target, X } from 'lucide-react'

type Screen = 'setup' | 'session'

export default function App() {
  const [screen, setScreen] = useState<Screen>('setup')
  const [brandText, setBrandText] = useState('')

  useEffect(() => {
    const name = '𝐏𝐨𝐰𝐞𝐫 𝐓𝐞𝐬𝐭'
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setBrandText(name.slice(0, index))
      if (index >= name.length) window.clearInterval(timer)
    }, 115)
    return () => window.clearInterval(timer)
  }, [])
  const [targetInput, setTargetInput] = useState('20')
  const [target, setTarget] = useState(20)
  const [reps, setReps] = useState(0)
  const [cameraState, setCameraState] = useState<'idle' | 'ready' | 'error'>('idle')
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => () => streamRef.current?.getTracks().forEach(track => track.stop()), [])

  async function startSession() {
    const chosenTarget = Number(targetInput)
    if (!Number.isInteger(chosenTarget) || chosenTarget < 1 || chosenTarget > 999) return
    setTarget(chosenTarget)
    setReps(0)
    setScreen('session')
    setCameraState('idle')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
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

  function stopCamera() {
    streamRef.current?.getTracks().forEach(track => track.stop())
    streamRef.current = null
  }

  function backToSetup() {
    stopCamera()
    setScreen('setup')
    setCameraState('idle')
  }

  return (
    <main className="app">
      <header className="header">
        <a className="brand" href="#home" onClick={event => { event.preventDefault(); backToSetup() }}>
          <span className="brand-name">{brandText}<i aria-hidden="true" /></span>
        </a>
        {screen !== 'setup' && <button className="icon-button" onClick={backToSetup} aria-label="بازگشت"><X size={21}/></button>}
      </header>

      {screen === 'setup' ? (
        <section className="setup-screen">
          <div className="setup-hero">
            <div className="hero-topline"><span className="hero-mark">P</span><span>تمرین هوشمند</span></div>
            <div className="hero-copy">
              <span>POWER TEST / PUSH UP</span>
              <h1>هدف امروزت<br/>چند تا شناست؟</h1>
              <p>تعداد را مشخص کن؛ بقیه‌اش با ما.</p>
            </div>
            <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
            <div className="hero-number">01</div>
          </div>

          <div className="target-card">
            <div className="target-card-heading">
              <div className="target-icon"><Target size={21}/></div>
              <div><span className="field-label">حرکت انتخاب‌شده</span><h2>شنا سوئدی</h2></div>
            </div>
            <div className="target-input-wrap">
              <label htmlFor="target-count">تعداد هدف</label>
              <input
                id="target-count"
                type="number"
                inputMode="numeric"
                min="1"
                max="999"
                value={targetInput}
                onChange={event => setTargetInput(event.target.value)}
                aria-label="تعداد شنا سوئدی موردنظر"
              />
              <span className="unit-label">تکرار</span>
            </div>
            <div className="quick-targets">
              {[10, 20, 30, 50].map(value => (
                <button key={value} className={Number(targetInput) === value ? 'quick-target active' : 'quick-target'} onClick={() => setTargetInput(String(value))}>{value}</button>
              ))}
            </div>
          </div>

          <button className="primary-button" onClick={startSession} disabled={!Number.isInteger(Number(targetInput)) || Number(targetInput) < 1 || Number(targetInput) > 999}>
            ثبت و شروع
            <ChevronLeft className="button-arrow" size={22}/>
          </button>
          <p className="helper"><Camera size={16}/> در مرحله بعد دوربین فعال می‌شود.</p>
        </section>
      ) : (
        <section className="session-screen">
          <div className="session-heading">
            <div><span className="eyebrow">هدف تمرین</span><h1>شنا سوئدی</h1></div>
            <div className="target-pill">{target.toLocaleString('fa-IR')} تکرار</div>
          </div>

          <div className="camera-frame">
            <video ref={videoRef} autoPlay muted playsInline />
            {cameraState === 'idle' && <div className="camera-message"><Camera size={30}/><span>در حال اتصال به دوربین…</span></div>}
            {cameraState === 'error' && <div className="camera-message"><Camera size={30}/><span>دسترسی دوربین فعال نشد</span><small>مجوز دوربین مرورگر را بررسی کن.</small></div>}
            {cameraState === 'ready' && <span className="camera-status"><i/> دوربین روشن</span>}
          </div>

          <div className="counter-panel">
            <span className="counter-label">تعداد شناهای انجام‌شده</span>
            <div className="counter-line">
              <strong className="counter-value">{reps.toLocaleString('fa-IR')}</strong>
              <span className="counter-divider">/</span>
              <span className="counter-target">{target.toLocaleString('fa-IR')}</span>
            </div>
            <div className="progress-track"><span style={{ width: Math.min(100, reps / target * 100) + '%' }}/></div>
            <span className="progress-caption">{Math.min(100, Math.round(reps / target * 100)).toLocaleString('fa-IR')}٪ از هدف</span>
          </div>

          <div className="detection-status">
            <span className="status-dot"/>
            <span>آماده‌سازی تشخیص حرکت</span>
          </div>
          <p className="session-note">شمارش دستی وجود ندارد؛ عدد فقط باید پس از تشخیص صحیح حرکت توسط دوربین افزایش پیدا کند.</p>
        </section>
      )}
    </main>
  )
}