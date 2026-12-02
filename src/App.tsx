import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Dumbbell, Instagram, MapPin, Menu, Quote, X, Zap, type LucideIcon } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { aboutBanks, consultation, instagram, memberships, navigation, onlineTraining, performanceIncludes, performanceTraining, personalTraining, testimonials, threads } from './content'

type Package = typeof personalTraining[number] | typeof performanceTraining[number] | typeof onlineTraining | typeof memberships

function Brand({ mark = false }: { mark?: boolean }) {
  return (
    <Link to="/" aria-label="Banx Performance home" className="brand">
      {mark
        ? <img className="brand-mark" src="/assets/banx-logo.webp" alt="" width="272" height="200" />
        : <img src="/assets/banx-wordmark.webp" alt="" width="352" height="107" />}
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand mark />
        <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'site-nav is-open' : 'site-nav'} id="site-nav" aria-label="Main navigation" onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false) }}>
          {navigation.map(({ path, label }) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
        </nav>
        <Link className="button header-cta" to="/contact">Train with Banks <ArrowUpRight /></Link>
      </div>
    </header>
  )
}

function Overline({ children }: { children: ReactNode }) {
  return <p className="overline"><span aria-hidden="true" />{children}</p>
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-identity"><div><Brand /><p>Strength & performance coaching.<br />Englewood, Colorado</p></div><img src="/media/emblem.webp" width="76" height="66" alt="" loading="lazy" /></div>
          <div className="footer-social">
            <a href={instagram}><Instagram size={16} /> Instagram <ArrowUpRight size={14} /></a>
            <a href={threads}>Threads <ArrowUpRight size={14} /></a>
          </div>
          <nav aria-label="Footer navigation">{navigation.map(({ path, label }) => <Link key={path} to={path}>{label}</Link>)}</nav>
        </div>
        <div className="footer-base"><small>© {new Date().getFullYear()} Banx Performance</small><small>Built for the work.</small></div>
      </div>
    </footer>
  )
}

function NextStep({ title = 'LET’S GET TO WORK.' }: { title?: string }) {
  return (
    <section className="next-step">
      <div className="shell next-inner">
        <div><Overline>Take the next step</Overline><h2>{title}</h2><p>Tell Coach Banks where you are and what you want to work toward.</p></div>
        <Link className="button" to="/contact">Let’s talk training <ArrowUpRight /></Link>
      </div>
    </section>
  )
}

function TestimonialCards() {
  return (
    <div className="card-grid">
      {testimonials.map(({ name, quote }) => <figure key={name} className="quote-card"><Quote size={26} /><blockquote>{quote}</blockquote><figcaption>— {name}</figcaption></figure>)}
    </div>
  )
}

function ConsultBox() {
  return <aside className="consult-box"><div><h2>NOT SURE WHERE TO START?</h2><p>Book a consultation to talk through your goals with Coach Banks.</p></div><a href={consultation} className="button">Book a consult <ArrowUpRight /></a></aside>
}

function Home() {
  const featured = [
    { icon: Dumbbell, tag: '01 / IN PERSON', title: 'Personal training', description: 'One-on-one strength and conditioning with Coach Banks — coaching that adapts as you get stronger.', path: '/personal-training' },
    { icon: Zap, tag: '02 / SPORT', title: 'Athletic performance', description: 'Build the strength, speed, and power your sport demands, with work that transfers to competition.', path: '/performance-training' },
    { icon: Quote, tag: '03 / RESULTS', title: 'Client results', description: 'Hear from athletes and everyday trainees who train with Coach Banks at KNGDM.', path: '/testimonials' },
  ]
  return (
    <>
      <section className="hero">
        <img className="hero-photo" src="/media/hero.webp" alt="" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="shell hero-content">
          <Overline>Strength & performance coaching</Overline>
          <h1>TRAIN WITH<br /><em>PURPOSE.</em></h1>
          <p>Build strength, move faster, and show up ready. Train with Coach Banks at KNGDM Sports Performance in Englewood.</p>
          <div className="hero-actions">
            <Link to="/personal-training" className="button">Personal training <ArrowUpRight /></Link>
            <Link to="/performance-training" className="button outline">Performance training <ArrowRight /></Link>
          </div>
          <a className="hero-location" href="#training"><ArrowDown size={15} /> Englewood, CO</a>
        </div>
      </section>
      <div className="values-strip" aria-label="Banx Performance core values">
        <div className="shell values-inner">
          {['Belief', 'Accountability', 'Toughness', 'Dedication'].map((value) => <span key={value}><i aria-hidden="true" />{value}</span>)}
        </div>
      </div>
      <section className="section shell" id="training">
        <div className="section-intro">
          <div><Overline>01 / Find your fit</Overline><h2>WAYS TO TRAIN.</h2></div>
          <p>Get a plan that fits what you want to do, whether that’s lifting with confidence, getting faster for your sport, or seeing what coaching can do for you.</p>
        </div>
        <div className="card-grid">
          {featured.map(({ icon: Icon, tag, title, description, path }) => (
            <Link to={path} className="feature-card" key={title}>
              <div className="card-top"><span className="card-icon"><Icon size={24} strokeWidth={1.7} /></span><ArrowUpRight className="card-arrow" size={20} /></div>
              <div><p className="tag">{tag}</p><h3>{title}</h3><p>{description}</p></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="coach-section section" aria-labelledby="coach-heading">
        <div className="shell coach-grid">
          <figure className="coach-image"><img src="/assets/coach-banx.webp" alt="Coach Banks Telkamp" loading="lazy" /><figcaption>BANKS TELKAMP / CSCS</figcaption></figure>
          <div>
            <Overline>02 / Meet the coach</Overline>
            <h2 id="coach-heading">MEET COACH <em>BANKS.</em></h2>
            <p className="overline coach-subtitle"><span aria-hidden="true" />Founder of BANXPERFORMANCE | Strength &amp; Conditioning Coach | CSCS</p>
            <p>Coach Banks is a Certified Strength and Conditioning Specialist (CSCS), sports performance coach, and founder of BanxPerformance. He focuses on improving qualities that pertain to an athlete’s sport such as strength, speed, power, agility, and long-term physical performance. His philosophy emphasizes repeatable approaches, informed coaching decisions, and a wholistic outlook on human performance development. With coaching and playing experience at the collegiate level &amp; graduate studies in exercise and sport science, BanxPerformance combines evidence-based training, coaching, and programming to help athletes maximize their potential.</p>
            <p className="coach-tagline">Train with purpose. Perform with confidence.</p>
            <a className="button" href={aboutBanks}>More about me <ArrowUpRight /></a>
          </div>
        </div>
      </section>
      <section className="section shell testimonials">
        <div className="section-intro">
          <div><Overline>03 / Athlete feedback</Overline><h2>FROM THE PEOPLE<br /> DOING THE WORK.</h2></div>
          <Link className="text-link" to="/testimonials">All client results <ArrowUpRight size={17} /></Link>
        </div>
        <TestimonialCards />
      </section>
      <NextStep />
    </>
  )
}

function PageIntro({ kicker, title, accent, children }: { kicker: string; title: string; accent?: string; children: ReactNode }) {
  return (
    <section className="page-intro">
      <div className="shell">
        <Overline>{kicker}</Overline>
        <h1>{title}{accent && <> <em>{accent}</em></>}</h1>
        <p>{children}</p>
      </div>
    </section>
  )
}

function PackageCard({ pkg, index, Icon }: { pkg: Package; index: number; Icon: LucideIcon }) {
  return (
    <article className={'cta' in pkg ? 'program-card package-card is-wide' : 'program-card package-card'}>
      <div className="card-top"><span className="card-icon"><Icon size={25} strokeWidth={1.7} /></span><span className="tag">PACKAGE / 0{index + 1}</span></div>
      <div className="package-body">
        {'sessions' in pkg
          ? <h3 className="package-count"><span>{pkg.sessions}</span>{' '}sessions / month</h3>
          : <h3>{pkg.name}</h3>}
        {'price' in pkg && <p className="package-price">{pkg.price}{' '}<span className="price-per">{pkg.priceNote}</span></p>}
        {'perSession' in pkg && <p className="tag package-per-session">{pkg.perSession}</p>}
        <p className="package-detail">{pkg.detail}</p>
      </div>
      <a className="text-link" href={pkg.url} target="_blank" rel="noopener noreferrer">{'cta' in pkg ? pkg.cta : 'Purchase'} <ArrowUpRight size={17} /><span className="visually-hidden"> (opens in a new tab)</span></a>
    </article>
  )
}

function PackageGrid({ items, Icon }: { items: Package[]; Icon: LucideIcon }) {
  return (
    <div className="package-grid">
      {items.map((pkg, index) => <PackageCard key={pkg.url} pkg={pkg} index={index} Icon={Icon} />)}
    </div>
  )
}

function PersonalTraining() {
  return (
    <>
      <PageIntro kicker="Personal training" title="ONE ON ONE" accent="COACHING.">Train one-on-one with Coach Banks at KNGDM Sports Performance. Build strength, move better, and stay accountable with a monthly package that fits your week.</PageIntro>
      <section className="section shell">
        <div className="section-intro">
          <div><Overline>Monthly packages</Overline><h2>CHOOSE YOUR<br />FREQUENCY.</h2></div>
          <p>In-person packages are one-on-one coaching at KNGDM in Englewood. Pick the session count that fits your schedule, or train remotely with online coaching.</p>
        </div>
        <PackageGrid items={[...personalTraining, onlineTraining]} Icon={Dumbbell} />
        <ConsultBox />
      </section>
      <NextStep />
    </>
  )
}

function PerformanceTraining() {
  return (
    <>
      <PageIntro kicker="Performance training" title="BUILT FOR" accent="ATHLETES.">Sports performance training for athletes who want strength, speed, power, and resilience — hand-coached by Coach Banks at KNGDM.</PageIntro>
      <section className="section shell">
        <div className="section-intro">
          <div><Overline>Performance packages</Overline><h2>POWER, SPEED,<br />AND RESILIENCE.</h2></div>
          <div className="include-box">
            <p className="tag">WHAT’S INCLUDED</p>
            <ul>{performanceIncludes.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
        <PackageGrid items={[...performanceTraining, memberships]} Icon={Zap} />
        <ConsultBox />
      </section>
      <NextStep />
    </>
  )
}

function Testimonials() {
  return (
    <>
      <PageIntro kicker="Client feedback" title="THE WORK" accent="SHOWS.">Don’t take our word for it. Here’s what athletes and everyday trainees say after training with Coach Banks.</PageIntro>
      <section className="section shell testimonials">
        <TestimonialCards />
      </section>
      <NextStep />
    </>
  )
}

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'invalid' | 'error'>('idle')
  const sending = status === 'sending'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const body = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (response.ok && (await response.json()).ok === true) {
        form.reset()
        setStatus('success')
      } else {
        setStatus(response.status === 400 ? 'invalid' : 'error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageIntro kicker="Contact Coach Banks" title="LET’S TALK" accent="TRAINING.">Tell me what you’re working toward, what’s getting in the way, and where you’d like to start.</PageIntro>
      <div className="section shell contact-grid">
        <section className="contact-details">
          <Overline>KNGDM · Englewood</Overline><h2>GET IN TOUCH.</h2>
          <p>Have a question about working together? Send a note or book a consultation to talk through your goals.</p>
          <div className="contact-location"><MapPin size={22} /><div><h3>In-person coaching</h3><p>KNGDM Sports Performance<br />333 Inverness Drive South<br />Englewood, CO 80112</p></div></div>
          <a className="text-link" href={consultation}>Book a consultation <ArrowUpRight size={17} /></a>
          <a className="text-link" href={instagram}>Find @coachbanx on Instagram <ArrowUpRight size={17} /></a>
        </section>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>WRITE A MESSAGE.</h2><p>Tell me a little about your goals so we can figure out where to start.</p>
          <label htmlFor="name">Name <span>(required)</span></label><input name="name" id="name" autoComplete="name" maxLength={120} required disabled={sending} />
          <label htmlFor="email">Email <span>(required)</span></label><input name="email" id="email" type="email" autoComplete="email" maxLength={254} required disabled={sending} />
          <label htmlFor="message">Message <span>(required)</span></label><textarea name="message" id="message" rows={5} maxLength={1500} required disabled={sending} />
          <div hidden><label htmlFor="website">Leave this field empty</label><input name="website" id="website" tabIndex={-1} autoComplete="off" /></div>
          <button className="button" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <ArrowUpRight /></button>
          {status === 'success' && <p className="form-status success" role="status">Thanks for reaching out. Your message was sent to Coach Banks.</p>}
          {status === 'invalid' && <p className="form-status error" role="alert">Check that your name, email, and message are filled in correctly.</p>}
          {status === 'error' && <p className="form-status error" role="alert">We couldn’t send your message. Please try again in a few minutes.</p>}
        </form>
      </div>
    </>
  )
}

function NotFound() {
  return <><PageIntro kicker="404 / Page not found" title="OFF" accent="TRACK.">We couldn’t find that page. Head back home to get your bearings.</PageIntro><div className="shell section"><Link to="/" className="button">Back to home <ArrowRight /></Link></div></>
}

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const label = navigation.find(({ path }) => path === pathname)?.label ?? 'Page not found'
    document.title = pathname === '/' ? 'Banx Performance | Denver Metro Strength & Performance Coaching' : label + ' | Banx Performance'
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personal-training" element={<PersonalTraining />} />
          <Route path="/performance-training" element={<PerformanceTraining />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
