import { useEffect, useRef, useState } from 'react'
import { Camera, Check, ChevronLeft, Target, X } from 'lucide-react'

type Screen = 'setup' | 'session' | 'complete'

export default function App() {
  const [screen, setScreen] = useState<Screen>('setup')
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

  function finishSession() {
    stopCamera()
    setScreen('complete')
  }

  return (
    <main className="app">
      <header className="header">
        <a className="brand" href="#home" onClick={event => { event.preventDefault(); backToSetup() }}>
          <span className="brand-mark">P</span><span>POWER TEST</span>
        </a>
        {screen !== 'setup' && <button className="icon-button" onClick={backToSetup} aria-label="بازگشت"><X size={21}/></button>}
      </header>

      {screen === 'setup' ? (
        <section className="setup-screen">
          <div className="intro">
            <span className="eyebrow">آماده‌ای شروع کنی؟</span>
            <h1>هدف خودت رو<br/><span>مشخص کن.</span></h1>
            <p>تعداد شناهایی که می‌خوای انجام بدی رو وارد کن.</p>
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
      ) : screen === 'session' ? (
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
      ) : (
        <section className="complete-screen">
          <div className="complete-icon"><Check size={34}/></div>
          <span className="eyebrow">تمرین تمام شد</span>
          <h1>آفرین!</h1>
          <p>هدف {target.toLocaleString('fa-IR')} تکرار برای این تمرین ثبت شد.</p>
          <button className="primary-button" onClick={backToSetup}>تمرین جدید <ChevronLeft className="button-arrow" size={22}/></button>
        </section>
      )}
    </main>
  )
}