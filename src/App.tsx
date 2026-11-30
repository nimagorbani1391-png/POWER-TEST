import { useState } from 'react'
import {
  Activity, ArrowLeft, Award, BarChart3, Check, ChevronLeft,
  CircleUserRound, Dumbbell, Flame, House, Medal, Play,
  Plus, Trophy, UserRound, X, Zap
} from 'lucide-react'

const exercises = [
  { id: 'pushup', name: 'شنا سوئدی', detail: 'قدرت بالاتنه', record: '۳۲', unit: 'تکرار', icon: Activity },
  { id: 'pullup', name: 'بارفیکس', detail: 'قدرت کششی', record: '۱۲', unit: 'تکرار', icon: Dumbbell },
  { id: 'squat', name: 'اسکوات', detail: 'قدرت پایین‌تنه', record: '۵۰', unit: 'تکرار', icon: BarChart3 },
]
const ranking = [
  { name: 'آرمان', count: '۴۸', rank: '۱' },
  { name: 'پارسا', count: '۴۱', rank: '۲' },
  { name: 'نیما', count: '۳۲', rank: '۳', current: true },
  { name: 'محمد', count: '۲۹', rank: '۴' },
]

function Header({ onProfile }) {
  return <header className="topbar">
    <a className="brand" href="#home" aria-label="صفحه اصلی"><span className="brand-symbol"><Zap size={22} fill="currentColor" /></span><span>POWER TEST</span></a>
    <button className="profile-button" onClick={onProfile} aria-label="پروفایل"><CircleUserRound size={25} /></button>
  </header>
}

function SectionHeading({ title, action, onAction }) {
  return <div className="section-heading"><h2>{title}</h2>{action && <button onClick={onAction}>{action}<ChevronLeft size={18}/></button>}</div>
}

function ExerciseCard({ item, onClick }) {
  const Icon = item.icon
  return <button className="exercise-card" onClick={() => onClick(item)}>
    <span className="exercise-symbol"><Icon size={27}/></span>
    <span className="exercise-info"><strong>{item.name}</strong><small>{item.detail}</small></span>
    <span className="exercise-record"><b>{item.record}</b><small>{item.unit}</small></span>
    <ChevronLeft className="exercise-chevron" size={20}/>
  </button>
}

function Home({ onStart, onExercises, onCompetition }) {
  return <main className="page">
    <section className="welcome">
      <div><span className="overline">POWER TEST</span><h1>وقتشه قوی‌تر بشی.</h1><p>هر تکرار، یک قدم جلوتر.</p></div>
      <div className="welcome-mark"><Zap size={38} fill="currentColor"/></div>
    </section>
    <button className="start-card" onClick={onStart}>
      <span className="start-icon"><Play size={25} fill="currentColor"/></span>
      <span><strong>شروع تمرین</strong><small>حرکتت رو انتخاب کن و رکورد بزن</small></span>
      <ArrowLeft size={23}/>
    </button>
    <section className="stats">
      <div><span>رکورد شنا</span><strong>۳۲</strong><small>تکرار</small></div>
      <div><span>تمرین‌ها</span><strong>۱۲</strong><small>جلسه</small></div>
      <div><span>رتبه تو</span><strong>۳</strong><small>این هفته</small></div>
    </section>
    <SectionHeading title="حرکت‌های ورزشی" action="همه حرکت‌ها" onAction={onExercises}/>
    <div className="exercise-list">{exercises.map(item => <ExerciseCard key={item.id} item={item} onClick={onStart}/>)}</div>
    <section className="rank-preview">
      <div><span className="overline">رقابت هفتگی</span><h2>جایگاهت رو ببین</h2><p>با ثبت رکورد، در جدول بالا برو.</p></div>
      <button onClick={onCompetition}>مشاهده رتبه‌بندی <ChevronLeft size={18}/></button>
    </section>
  </main>
}

function ExercisesPage({ onChoose }) {
  return <main className="page inner-page"><span className="overline">تمرین</span><h1>یک حرکت انتخاب کن</h1><p className="page-lead">حرکت موردنظرت رو انتخاب کن و برای ثبت رکورد آماده شو.</p><div className="exercise-list large-list">{exercises.map(item => <ExerciseCard key={item.id} item={item} onClick={onChoose}/>)}</div></main>
}

function CompetitionPage() {
  return <main className="page inner-page"><span className="overline">رقابت</span><h1>جدول قدرت</h1><p className="page-lead">رتبه‌بندی هفتگی · حرکت شنا سوئدی</p><div className="leaderboard">{ranking.map(row => <div className={row.current ? 'rank-row current' : 'rank-row'} key={row.rank}><span className="rank-number">{row.rank}</span><span className="rank-avatar">{row.name[0]}</span><strong>{row.name}{row.current && <small> شما</small>}</strong><b>{row.count}<small> تکرار</small></b></div>)}</div><div className="info-note">این رتبه‌بندی در نسخه نمایشی از داده‌های نمونه استفاده می‌کند.</div></main>
}

function ProfilePage() {
  return <main className="page inner-page"><span className="overline">حساب کاربری</span><div className="profile-hero"><div className="large-avatar">ن</div><h1>نیما</h1><p>عضو POWER TEST</p></div><div className="profile-stats"><div><strong>۱۲</strong><span>تمرین</span></div><div><strong>۳۲</strong><span>بهترین رکورد</span></div><div><strong>۳</strong><span>رتبه هفتگی</span></div></div><div className="profile-row"><Award size={22}/><span>دستاوردهای من</span><ChevronLeft/></div><div className="profile-row"><Activity size={22}/><span>سوابق تمرین</span><ChevronLeft/></div></main>
}

function BottomNav({ active, setActive }) {
  const tabs = [{id:'home',label:'خانه',icon:House},{id:'exercises',label:'تمرین',icon:Dumbbell},{id:'competition',label:'رقابت',icon:Trophy},{id:'profile',label:'پروفایل',icon:UserRound}]
  return <nav className="bottom-nav">{tabs.map(tab => {const Icon=tab.icon;return <button key={tab.id} className={active===tab.id?'active':''} onClick={()=>setActive(tab.id)}><Icon size={23}/><span>{tab.label}</span></button>})}</nav>
}

function ExerciseSheet({ exercise, onClose, onBegin }) {
  if (!exercise) return null
  const Icon=exercise.icon
  return <div className="overlay" onClick={onClose}><section className="sheet" onClick={e=>e.stopPropagation()}>
    <div className="sheet-handle"/>
    <button className="close-sheet" onClick={onClose} aria-label="بستن"><X/></button>
    <span className="exercise-symbol sheet-symbol"><Icon size={30}/></span>
    <span className="overline">آماده‌ای؟</span><h2>{exercise.name}</h2><p>رکورد فعلی تو: {exercise.record} تکرار</p>
    <button className="primary-button" onClick={()=>onBegin(exercise)}>شروع شمارش <Play size={19} fill="currentColor"/></button>
  </section></div>
}

function WorkoutSheet({ exercise, reps, onAdd, onFinish }) {
  if (!exercise) return null
  return <div className="overlay"><section className="workout-sheet">
    <button className="close-sheet" onClick={onFinish} aria-label="پایان تمرین"><X/></button>
    <span className="overline">جلسه تمرینی نمایشی</span><h2>{exercise.name}</h2>
    <div className="rep-counter"><strong>{reps.toLocaleString('fa-IR')}</strong><span>تکرار</span></div>
    <button className="count-button" onClick={onAdd}><Plus size={28}/> ثبت یک تکرار</button>
    <button className="finish-button" onClick={onFinish}><Check size={19}/> پایان تمرین</button>
    <p className="demo-note">شمارش در این نسخه به‌صورت دستی و نمایشی است.</p>
  </section></div>
}

export default function App() {
  const [active, setActive] = useState('home')
  const [selected, setSelected] = useState(null)
  const [training, setTraining] = useState(null)
  const [reps, setReps] = useState(0)
  const openExercise = (item) => setSelected(item || exercises[0])
  const beginWorkout = (item) => { setSelected(null); setTraining(item); setReps(0) }
  const finishWorkout = () => { setTraining(null); setActive('home') }
  return <div className="app-shell">
    <div className="app-frame">
      <Header onProfile={()=>setActive('profile')}/>
      {active==='home' && <Home onStart={openExercise} onExercises={()=>setActive('exercises')} onCompetition={()=>setActive('competition')}/>}
      {active==='exercises' && <ExercisesPage onChoose={openExercise}/>}
      {active==='competition' && <CompetitionPage/>}
      {active==='profile' && <ProfilePage/>}
      <BottomNav active={active} setActive={setActive}/>
      <ExerciseSheet exercise={selected} onClose={()=>setSelected(null)} onBegin={beginWorkout}/>
      <WorkoutSheet exercise={training} reps={reps} onAdd={()=>setReps(v=>v+1)} onFinish={finishWorkout}/>
    </div>
  </div>
}
