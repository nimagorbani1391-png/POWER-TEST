import {
  Activity, Award, Bell, ChevronLeft, ChevronRight, Flame,
  Footprints, Medal, MoreHorizontal, Plus, Settings, ShieldCheck,
  Target, Trophy, TrendingUp, UserRound, Zap
} from 'lucide-react'

const records = [
  { title: 'شنا سوئدی', value: '۳۲', unit: 'تکرار', icon: Activity, tone: 'blue', date: '۲ روز پیش' },
  { title: 'بارفیکس', value: '۱۲', unit: 'تکرار', icon: TrendingUp, tone: 'purple', date: '۵ روز پیش' },
  { title: 'اسکوات', value: '۵۰', unit: 'تکرار', icon: Footprints, tone: 'orange', date: 'دیروز' },
]

const activities = [
  { title: 'شنا سوئدی', detail: 'بالاتنه · قدرتی', icon: Activity, tone: 'blue' },
  { title: 'بارفیکس', detail: 'بالاتنه · کششی', icon: TrendingUp, tone: 'purple' },
  { title: 'اسکوات', detail: 'پایین‌تنه · استقامتی', icon: Footprints, tone: 'orange' },
]

function Brand() {
  return <a className="brand" href="#home" aria-label="پاور تست">
    <span className="brand-mark"><Zap size={19} fill="currentColor" /></span>
    <span className="brand-name">POWER<span>TEST</span></span>
  </a>
}

function Header() {
  return <header className="topbar">
    <Brand />
    <div className="topbar-actions">
      <button className="top-icon" aria-label="تنظیمات"><Settings size={19} /></button>
      <button className="top-icon has-notice" aria-label="اعلان‌ها"><Bell size={19} /><i /></button>
      <button className="user-avatar" aria-label="پروفایل کاربر">ن</button>
    </div>
  </header>
}

function Greeting() {
  return <section className="greeting">
    <div>
      <span className="muted-label">دوشنبه، ۹ آذر ۱۴۰۵</span>
      <h1>سلام، نیما <span>👋</span></h1>
      <p>برای یک رکورد تازه آماده‌ای؟</p>
    </div>
    <div className="level-badge"><span className="level-icon"><ShieldCheck size={17} /></span><span><b>سطح ۴</b><small>ورزشکار پرتلاش</small></span></div>
  </section>
}

function StreakCard() {
  return <section className="streak-card">
    <div className="streak-main">
      <div className="streak-icon"><Flame size={22} fill="currentColor" /></div>
      <div><span>زنجیره تمرین</span><strong>۳ روز متوالی</strong><small>همین‌طور ادامه بده!</small></div>
    </div>
    <div className="week-days" aria-label="روزهای فعالیت هفته">
      {['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map((day, i) => <div className={i < 3 ? 'day done' : 'day'} key={day + i}><span>{day}</span><i>{i < 3 ? '✓' : ''}</i></div>)}
    </div>
  </section>
}

function TodaySummary() {
  return <section className="today-summary">
    <div className="section-title"><div><span className="eyebrow">نمای کلی</span><h2>عملکرد امروز</h2></div><button className="more-button" aria-label="بیشتر"><MoreHorizontal size={20} /></button></div>
    <div className="summary-grid">
      <article className="summary-card primary-stat"><span className="summary-icon"><Target size={18} /></span><strong>۲</strong><span>تمرین انجام‌شده</span><small><TrendingUp size={12} /> یک تمرین تا هدفت</small></article>
      <article className="summary-card"><span className="summary-icon soft-purple"><Zap size={18} /></span><strong>۴۸</strong><span>تکرار امروز</span><small>در ۲ حرکت</small></article>
      <article className="summary-card"><span className="summary-icon soft-orange"><Flame size={18} /></span><strong>۸</strong><span>دقیقه فعالیت</span><small>زمان مفید تمرین</small></article>
    </div>
  </section>
}

function StartWorkout() {
  return <section className="start-section">
    <div className="section-title"><div><span className="eyebrow">شروع کن</span><h2>چه حرکتی می‌زنی؟</h2></div><a href="#exercises" className="all-link">همه <ChevronLeft size={15} /></a></div>
    <div className="activity-list" id="exercises">
      {activities.map(item => {
        const Icon = item.icon
        return <a href="#start" className="activity-item" key={item.title}>
          <span className={`activity-icon ${item.tone}`}><Icon size={21} /></span>
          <span className="activity-copy"><b>{item.title}</b><small>{item.detail}</small></span>
          <span className="activity-arrow"><ChevronLeft size={18} /></span>
        </a>
      })}
    </div>
  </section>
}

function PersonalRecords() {
  return <section className="records-section">
    <div className="section-title"><div><span className="eyebrow">بهترین عملکرد تو</span><h2>رکوردهای شخصی</h2></div><a href="#records" className="all-link">مشاهده همه <ChevronLeft size={15} /></a></div>
    <div className="record-grid">
      {records.map(item => {
        const Icon = item.icon
        return <article className="record-card" key={item.title}>
          <div className={`record-icon ${item.tone}`}><Icon size={17} /></div>
          <span className="record-title">{item.title}</span>
          <div className="record-value">{item.value}<small>{item.unit}</small></div>
          <span className="record-date">{item.date}</span>
        </article>
      })}
    </div>
  </section>
}

function ChallengeCard() {
  return <section className="challenge-card">
    <div className="challenge-top"><span className="challenge-icon"><Trophy size={20} /></span><span className="challenge-chip">چالش فعال</span></div>
    <div className="challenge-copy"><h3>چالش ۷ روز قدرت</h3><p>این هفته برای خودت یک هدف تازه بساز.</p></div>
    <div className="challenge-bottom"><div className="challenge-progress"><div><span>پیشرفت تو</span><b>۳ از ۷ روز</b></div><div className="progress-track"><i /></div></div><button aria-label="مشاهده چالش"><ChevronLeft size={19} /></button></div>
  </section>
}

function BottomNav() {
  return <nav className="bottom-nav" aria-label="ناوبری اصلی">
    <a className="selected" href="#home"><Activity size={20} /><span>خانه</span></a>
    <a href="#exercises"><Zap size={20} /><span>تمرین</span></a>
    <a href="#leaderboard"><Trophy size={20} /><span>رقابت</span></a>
    <a href="#records"><Medal size={20} /><span>دستاوردها</span></a>
    <a href="#profile"><UserRound size={20} /><span>پروفایل</span></a>
  </nav>
}

export default function App() {
  return <div className="app-shell" id="home">
    <div className="app-frame">
      <Header />
      <main className="dashboard">
        <Greeting />
        <StreakCard />
        <TodaySummary />
        <StartWorkout />
        <PersonalRecords />
        <ChallengeCard />
        <div className="dashboard-footer"><span>POWER TEST</span><span>قوی‌تر از دیروز.</span></div>
      </main>
      <BottomNav />
    </div>
  </div>
}
