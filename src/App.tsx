import {
  Activity, ArrowLeft, ArrowUpLeft, Award, Bell, ChevronLeft, ChevronUp,
  CircleHelp, Flame, Medal, Menu, MoreHorizontal, Play, ShieldCheck,
  Sparkles, Target, Trophy, Users, Zap
} from 'lucide-react'

const exercises = [
  { name: 'شنا سوئدی', en: 'PUSH UPS', count: '۱۲,۴۸۰', unit: 'رکورد ثبت‌شده', icon: '↗', tone: 'blue', tag: 'محبوب‌ترین' },
  { name: 'بارفیکس', en: 'PULL UPS', count: '۸,۲۱۵', unit: 'رکورد ثبت‌شده', icon: '⌁', tone: 'ink', tag: 'قدرتی' },
  { name: 'اسکوات', en: 'SQUATS', count: '۶,۹۳۰', unit: 'رکورد ثبت‌شده', icon: '⌖', tone: 'pale', tag: 'استقامتی' },
]

const leaders = [
  { rank: '۰۱', name: 'آراد محمدی', score: '۸۷', initials: 'آم', color: 'avatar-blue', change: '+۳' },
  { rank: '۰۲', name: 'پارسا کریمی', score: '۸۲', initials: 'پک', color: 'avatar-violet', change: '+۱' },
  { rank: '۰۳', name: 'امیرحسین رضایی', score: '۷۹', initials: 'ار', color: 'avatar-orange', change: '−۱' },
]

function Brand() {
  return <a className="brand" href="#" aria-label="صفحه اصلی پاور تست">
    <span className="brand-mark"><Zap size={20} fill="currentColor" strokeWidth={2.5} /></span>
    <span className="brand-name">POWER<span>TEST</span><small>تست قدرت</small></span>
  </a>
}

function Header() {
  return <header className="header">
    <div className="header-inner">
      <Brand />
      <nav className="main-nav" aria-label="ناوبری اصلی">
        <a className="nav-link active" href="#home">خانه</a>
        <a className="nav-link" href="#exercises">حرکت‌ها</a>
        <a className="nav-link" href="#leaderboard">رتبه‌بندی</a>
        <a className="nav-link" href="#challenges">چالش‌ها</a>
      </nav>
      <div className="header-actions">
        <button className="icon-button notification" aria-label="اعلان‌ها"><Bell size={19} /><i /></button>
        <button className="profile-button"><span className="profile-avatar">ن</span><span>حساب کاربری</span><ChevronLeft size={15} /></button>
        <button className="mobile-menu" aria-label="باز کردن منو"><Menu size={22} /></button>
      </div>
    </div>
  </header>
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-copy">
      <div className="eyebrow"><span className="eyebrow-dot" /> وقتشه خودتو به چالش بکشی</div>
      <h1>قدرتت رو<br /><span>به رخ بکش.</span></h1>
      <p>رکورد بزن، با بقیه رقابت کن و هر روز<br className="desktop-break" /> یک قدم به نسخه قوی‌تر خودت نزدیک شو.</p>
      <div className="hero-actions">
        <a className="primary-button" href="#exercises"><span>شروع رقابت</span><ArrowLeft size={18} /></a>
        <a className="text-button" href="#leaderboard">مشاهده رتبه‌بندی <ArrowUpLeft size={16} /></a>
      </div>
      <div className="hero-proof"><div className="proof-avatars"><span>م</span><span>آ</span><span>ر</span><span>+</span></div><span>همراه هزاران ورزشکار باش</span></div>
    </div>
    <div className="hero-art" aria-label="تصویر گرافیکی ورزشکار در حال تمرین">
      <div className="art-grid" />
      <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
      <div className="art-number">01<span>/03</span></div>
      <div className="athlete-card">
        <div className="athlete-top"><span>قدرت واقعی، نتیجه واقعی</span><span className="live-dot" /></div>
        <div className="athlete-figure">
          <div className="figure-head" /><div className="figure-body" /><div className="figure-arm arm-left" /><div className="figure-arm arm-right" /><div className="figure-leg leg-left" /><div className="figure-leg leg-right" />
          <div className="figure-floor" />
        </div>
        <div className="art-caption"><span className="caption-icon"><Activity size={17} /></span><span><b>فراتر از محدودیت</b><small>هر تکرار، یک قدم جلوتر</small></span><ArrowUpLeft size={18} /></div>
      </div>
      <div className="floating-stat"><span className="stat-icon"><Flame size={17} /></span><span><b>+۲۴٪</b><small>رشد عملکرد این هفته</small></span></div>
      <div className="hero-side-label">POWER YOUR LIMITS</div>
    </div>
  </section>
}

function SectionHeading({ eyebrow, title, link }: { eyebrow: string; title: string; link?: string }) {
  return <div className="section-heading"><div><span className="section-eyebrow">{eyebrow}</span><h2>{title}</h2></div>{link && <a className="section-link" href="#exercises">{link}<ArrowLeft size={16} /></a>}</div>
}

function Overview() {
  return <section className="overview">
    <div className="overview-intro"><span className="section-eyebrow">POWER TEST COMMUNITY</span><h2>اینجا جای <span>قوی‌تر شدنه.</span></h2><p>یک جامعه پرانرژی برای سنجیدن توانایی‌ها و ثبت پیشرفت‌ها.</p></div>
    <div className="overview-stats">
      <div className="overview-stat"><span className="overview-icon"><Users size={19} /></span><div><b>۱۲,۸۰۰+</b><small>ورزشکار فعال</small></div></div>
      <div className="overview-stat"><span className="overview-icon"><Trophy size={19} /></span><div><b>۴۸,۲۵۰</b><small>رکورد ثبت‌شده</small></div></div>
      <div className="overview-stat"><span className="overview-icon"><Target size={19} /></span><div><b>۱۲</b><small>چالش فعال</small></div></div>
    </div>
  </section>
}

function Exercises() {
  return <section className="section exercises-section" id="exercises">
    <SectionHeading eyebrow="تمرینت رو انتخاب کن" title="قدرتت رو بسنج" link="همه حرکت‌ها" />
    <div className="exercise-grid">
      {exercises.map((item, index) => <article className={`exercise-card ${item.tone}`} key={item.name}>
        <div className="exercise-card-top"><span className="exercise-index">۰{index + 1}</span><span className="exercise-tag">{item.tag}</span></div>
        <div className="exercise-symbol">{item.icon}</div>
        <div className="exercise-info"><span>{item.en}</span><h3>{item.name}</h3><div className="exercise-record"><b>{item.count}</b><small>{item.unit}</small></div></div>
        <a className="exercise-arrow" href="#challenges" aria-label={`مشاهده ${item.name}`}><ArrowLeft size={19} /></a>
      </article>)}
    </div>
  </section>
}

function Leaderboard() {
  return <section className="leader-section section" id="leaderboard">
    <div className="leader-main">
      <SectionHeading eyebrow="رقابت هفتگی" title="برترین ورزشکارها" link="جدول کامل" />
      <div className="leader-tabs"><span className="selected">شنا سوئدی</span><span>بارفیکس</span><span>اسکوات</span></div>
      <div className="leader-list">
        {leaders.map(person => <div className="leader-row" key={person.rank}>
          <span className="leader-rank">{person.rank}</span><span className={`leader-avatar ${person.color}`}>{person.initials}</span>
          <span className="leader-name">{person.name}<small>سطح پیشرفته</small></span><span className="leader-score">{person.score}<small>امتیاز</small></span><span className="leader-change"><ChevronUp size={13} />{person.change}</span>
        </div>)}
      </div>
      <div className="leader-footer"><span><ShieldCheck size={15} /> رتبه‌بندی بر اساس رکوردهای تأییدشده</span><a href="#leaderboard">مشاهده همه <ArrowLeft size={15} /></a></div>
    </div>
    <aside className="challenge-card" id="challenges">
      <div className="challenge-decoration"><div className="challenge-ring ring-a" /><div className="challenge-ring ring-b" /><Trophy size={54} strokeWidth={1.25} /></div>
      <span className="challenge-label"><Sparkles size={14} /> چالش این هفته</span>
      <h3>۷ روز،<br />۷ فرصت برای<br /><span>قوی‌تر شدن.</span></h3>
      <p>هر روز رکورد خودت رو بهبود بده و به جمع برترین‌ها نزدیک‌تر شو.</p>
      <div className="challenge-progress"><div><span>پیشرفت چالش</span><b>۰ از ۷ روز</b></div><div className="progress-track"><i /></div></div>
      <a className="challenge-button" href="#challenges">مشاهده چالش‌ها <ArrowLeft size={17} /></a>
      <span className="challenge-watermark">07</span>
    </aside>
  </section>
}

function Footer() {
  return <footer className="footer"><div className="footer-brand"><Brand /><span>قوی‌تر از دیروز.</span></div><span className="footer-copy">© ۲۰۲۶ POWER TEST. تمام حقوق محفوظ است.</span><a href="#home">بازگشت به بالا <ArrowUpLeft size={15} /></a></footer>
}

export default function App() {
  return <div className="app-shell">
    <Header />
    <main className="container">
      <Hero />
      <Overview />
      <Exercises />
      <Leaderboard />
      <div className="bottom-cta"><div className="bottom-cta-icon"><Medal size={23} /></div><div><b>آماده‌ای رکورد بعدی رو ثبت کنی؟</b><span>مسیر پیشرفتت از همین‌جا شروع می‌شه.</span></div><a href="#exercises">بزن بریم <ArrowLeft size={17} /></a></div>
    </main>
    <Footer />
    <div className="mobile-bottom-nav"><a className="current" href="#home"><Activity size={19} /><span>خانه</span></a><a href="#exercises"><Zap size={19} /><span>تمرین‌ها</span></a><a href="#leaderboard"><Trophy size={19} /><span>رتبه‌بندی</span></a><a href="#challenges"><Award size={19} /><span>چالش‌ها</span></a></div>
  </div>
}