import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Award, BookOpen, Braces, CheckCircle2, Code2, Download, GitFork, GraduationCap, Layers3, BriefcaseBusiness, Mail, MapPin, Menu, Moon, Server, ShieldCheck, Sparkles, Sun, X } from 'lucide-react'
import { profile, impact, experience, internships, skills, certifications, awards, projects, type Project } from './content'
import ContactForm from './ContactForm'

const nav = ['Experience', 'Projects', 'Skills', 'Contact']
const skillIcons = [Code2, Layers3, Server, ShieldCheck, Braces, Sparkles]
const external = { target: '_blank', rel: 'noopener noreferrer' } as const
function SectionHeading({ label, title, description }: {label:string; title:string; description?:string}) {
  return <div className="section-heading"><p className="eyebrow"><span/>{label}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>
}
function SocialLinks({ contact = false }: { contact?: boolean }) {
  return <div className="social-links">
    <a href={profile.linkedin} {...external}><BriefcaseBusiness size={18}/> LinkedIn <ArrowUpRight size={13}/></a>
    <a href={profile.github} {...external}><GitFork size={18}/> GitHub <ArrowUpRight size={13}/></a>
    {contact && <Link to="/#contact"><Mail size={18}/> Contact <ArrowUpRight size={13}/></Link>}
  </div>
}
function ResumeLink({ compact = false }: { compact?:boolean }) {
  return <a className={compact ? 'button outline compact' : 'button outline'} href="/gopi-tammana-resume.pdf" download aria-label="Download Resume"><Download size={17}/> Resume</a>
}
function Header() {
  const [open, setOpen] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' }
  })
  const location = useLocation()
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* private browser */ }
  }, [theme])
  useEffect(() => { setOpen(false) }, [location.pathname, location.hash])
  function themeToggle() { setTheme(current => current === 'light' ? 'dark' : 'light') }
  return <header className="site-header">
    <div className="container header-inner">
      <Link className="brand" to="/" aria-label="Gopi Tammana home"><span className="monogram">GT<span>.</span></span><span className="brand-name">Gopi Tammana</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(item => <Link key={item} to={'/#'+item.toLowerCase()}>{item}</Link>)}</nav>
      <div className="header-actions">
        <button type="button" className="icon-button" onClick={themeToggle} aria-label={'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' mode'}>{theme === 'light' ? <Moon size={19}/> : <Sun size={19}/>}</button>
        <div className="desktop-resume"><ResumeLink compact/></div>
        <button type="button" ref={menuToggle} className="icon-button mobile-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={23}/>}</button>
      </div>
    </div>
    {open && <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);menuToggle.current?.focus()}}}>{nav.map(item=><Link key={item} to={'/#'+item.toLowerCase()} onClick={()=>setOpen(false)}>{item}<ArrowRight size={16}/></Link>)}<ResumeLink compact/></nav>}
  </header>
}
function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><Link className="brand footer-brand" to="/"><span className="monogram">GT<span>.</span></span><span>Gopi Tammana</span></Link><span>© {new Date().getFullYear()} · Built with React & TypeScript.</span><Link to="/#top" className="back-top">Back to top <ArrowUpRight size={15}/></Link></div></footer>
}
function Hero() {
  return <section id="top" className="hero container">
    <div className="hero-copy">
      <div className="hero-role"><span className="status-dot"/>Software Engineer 2 at JPMorganChase</div>
      <h1>Gopi Venkata Ajay<br className="hero-break"/> <span>Tammana<span className="hero-period">.</span></span></h1>
      <p className="hero-intro">I build <strong>scalable, accessible</strong> and high-performance web experiences with React.</p>
      <p className="hero-description">6+ years of front-end engineering, from reusable interfaces and performant applications to end-to-end delivery and team leadership.</p>
      <div className="hero-actions"><Link className="button primary" to="/#projects">Explore my work <ArrowUpRight size={19}/></Link><ResumeLink /></div>
      <SocialLinks contact/>
      <p className="hero-location"><MapPin size={16}/>{profile.location}</p>
    </div>
    <div className="hero-portrait">
      <div className="portrait-frame"><img src="/portrait-casual.webp" alt="Gopi Venkata Ajay Tammana in a tan smart-casual overshirt" width="900" height="1125" fetchPriority="high"/><div className="portrait-caption"><span>FRONT-END ENGINEERING</span><span className="portrait-clock"><span className="tiny-dot"/> React.js specialist</span></div></div>
      <div className="portrait-edge" aria-hidden="true"/>
    </div>
  </section>
}
function Impact() {
  return <section className="impact-wrap" aria-label="Career highlights"><div className="container"><div className="impact-caption"><span>CAREER IMPACT</span><span>Selected outcomes from my time at JPMorganChase</span></div><div className="impact-grid">{impact.map(item=><div key={item.label} className="impact-item"><strong>{item.value}</strong><span>{item.label}</span></div>)}</div></div></section>
}
function Experience() {
  return <section id="experience" className="section container"><SectionHeading label="Career journey" title="Engineering experience" description="Building thoughtful software across enterprise teams, with an emphasis on performance, quality and collaboration."/>
    <div className="timeline">{experience.map(job=><article className="job" key={job.role}><div className="job-date"><span>{job.dates}</span>{job.current && <small className="current-tag"><span className="tiny-dot"/> Current role</small>}</div><div className="timeline-marker"><span/></div><div className="job-content"><div className="job-top"><div className="company-mark">{job.mark}</div><div><p className="company">{job.company}</p><h3>{job.role}</h3></div></div><ul>{job.details.map(detail=><li key={detail}>{detail}</li>)}</ul></div></article>)}</div>
    <div className="internships"><p className="eyebrow"><span/>Early career</p>{internships.map(i=><div key={i.company}><strong>{i.company}</strong><span>{i.role} · {i.dates}</span></div>)}</div>
  </section>
}
function Tags({ items }: { items:string[] }) {
  return <div className="tags">{items.map(item=><span key={item}>{item}</span>)}</div>
}
function ProjectVisual({variant}: {variant:Project['visual']}) {
  return <div className={'project-visual visual-'+variant} aria-hidden="true">
    {variant === 'finance' && <div className="mock-window finance-window"><div className="mock-top"><div><span className="mock-dot"/> MoneyLens</div><span>Overview</span></div><div className="mock-body"><div className="mock-chart"><div className="donut"><span>Spend</span></div><div className="mock-lines"><i/><i/><i/></div></div><div className="mock-metrics"><div><small>Import</small><strong>PDF / CSV</strong></div><div><small>Processing</small><strong>Local OCR</strong></div><div className="mini-bars">{[32,45,28,58,47,65,52].map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div></div></div></div>}
    {variant === 'dashboard' && <div className="mock-window dashboard-window"><div className="mock-top"><div><span className="mock-dot"/> Analytics</div><span>Dashboard</span></div><div className="dash-layout"><div className="dash-sidebar"><i/><i/><i/><i/></div><div className="dash-main"><div className="dash-cards">{['Income','Savings','Payments'].map((name,i)=><div key={name}><small>{name}</small><div className="metric-line" style={{width:(48+i*15)+'%'}}/></div>)}</div><div className="dash-chart">{[25,50,36,67,46,79,61,88,74,92].map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div><div className="mock-lines"><i/><i/></div></div></div></div>}
    {variant === 'api' && <div className="mock-window api-window"><div className="mock-top"><div><span className="mock-dot"/> Task Manager API</div><span>REST</span></div><div className="routes">{[['GET','/task'],['POST','/task'],['PATCH','/task/:id'],['DELETE','/task/:id']].map(([method,path])=><div key={method}><span className={'method '+method.toLowerCase()}>{method}</span><code>{path}</code><CheckCircle2 size={13}/></div>)}</div></div>}
    {variant === 'chat' && <div className="mock-window chat-window"><div className="mock-top"><div><span className="mock-dot"/> Socket.IO</div><span>Connected</span></div><div className="chat-lines"><div><span className="chat-avatar">A</span><p>Hey! Ready to collaborate?</p></div><div className="chat-from"><p>Absolutely, let's build.</p><span className="chat-avatar">B</span></div><div><span className="chat-avatar">A</span><p>Message received <span>✓</span></p></div><div className="mock-input">Type a message <ArrowRight size={15}/></div></div></div>}
    <span className="visual-label">Illustration</span>
  </div>
}
function ProjectCard({project}: {project:Project}) {
  return <article className="project-card"><Link to={'/projects/'+project.slug} className="project-image-link" aria-label={'Explore '+project.name}><ProjectVisual variant={project.visual}/></Link><div className="project-info"><p className="project-category">{project.category}</p><h3><Link to={'/projects/'+project.slug}>{project.name} <ArrowUpRight size={22}/></Link></h3><p>{project.summary}</p><Tags items={project.stack}/><div className="project-actions"><Link className="text-link" to={'/projects/'+project.slug}>Case study <ArrowRight size={17}/></Link><a className="source-link" href={profile.github+'/'+project.repo} {...external}><GitFork size={17}/> Source</a></div></div></article>
}
function Projects() {
  return <section id="projects" className="section projects-section"><div className="container"><SectionHeading label="Selected work" title="Projects beyond the day job" description="Personal utilities and practice projects that explore React interfaces, data processing and backend fundamentals."/><div className="projects-grid">{projects.map(project=><ProjectCard key={project.slug} project={project}/>)}</div><a className="button outline more-projects" href={profile.github} {...external}>View all repositories <GitFork size={18}/></a></div></section>
}
function Skills() {
  return <section id="skills" className="container section"><SectionHeading label="Technical expertise" title="The tools behind my work" description="A React-first stack complemented by backend foundations, testing, cloud delivery and AI-assisted engineering."/><div className="skills-grid">{skills.map((skill,i)=>{const Icon=skillIcons[i];return <article className="skill-card" key={skill.title}><div className="skill-icon"><Icon size={21}/></div><h3>{skill.title}</h3><Tags items={skill.items}/></article>})}</div><div className="agent-note"><Sparkles size={23}/><div><h3>AI-assisted engineering</h3><p>I develop reusable AI agent skills with Claude and GitHub Copilot to streamline development, testing and delivery. My workflows are adopted across teams, with human-led technical decisions, review and approval.</p></div></div></section>
}
function Credentials() {
  return <section className="section credentials-section"><div className="container"><SectionHeading label="Learning & recognition" title="Invested in continuous growth"/><div className="credentials-grid"><div><h3 className="group-heading"><ShieldCheck size={22}/> Cloud certifications</h3><div className="credential-list">{certifications.map(cert=><article key={cert.name} className="credential"><span className="cert-mark">{cert.mark}</span><div><span className="muted">{cert.issuer}</span><h4>{cert.name}</h4><span className="muted">{cert.date} · Earned</span></div></article>)}</div></div><div><h3 className="group-heading"><Award size={22}/> Awards & recognition</h3><div className="award-list">{awards.map(award=><article className="award" key={award.title}><p>{award.date}</p><h4>{award.title}</h4><span>{award.text}</span></article>)}</div><div className="education"><GraduationCap size={24}/><div><p>EDUCATION</p><h4>B.Tech · Computer Science & Engineering</h4><span>K L University · 2020</span></div></div></div></div></div></section>
}
function Contact() {
  return <section id="contact" className="section container contact-section"><div className="contact-copy"><SectionHeading label="Get in touch" title="Let's connect." description="Interested in my work, an engineering opportunity or a collaboration? Drop me a message."/><SocialLinks/><p className="contact-location"><MapPin size={17}/>{profile.location}</p></div><ContactForm/></section>
}
function Home() { return <><Hero/><Impact/><Experience/><Projects/><Skills/><Credentials/><Contact/></> }
function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find(p=>p.slug===slug)
  useEffect(()=>{if(project) document.title=project.name+' | Gopi Tammana'},[project])
  if (!project) return <NotFound/>
  return <article className="container case-study"><Link to="/#projects" className="text-link back-link"><ArrowLeft size={18}/> Back to projects</Link><div className="case-hero"><div><p className="eyebrow"><span/>{project.category}</p><h1>{project.name}</h1><p className="case-description">{project.summary}</p><Tags items={project.stack}/><a className="button primary" href={profile.github+'/'+project.repo} {...external}><GitFork size={19}/> View source <ArrowUpRight size={17}/></a></div><ProjectVisual variant={project.visual}/></div><div className="case-content"><CaseSection title="Architecture" icon={<Layers3 size={22}/>}><p>{project.architecture}</p></CaseSection><CaseSection title="Features" icon={<Code2 size={22}/>}><ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul></CaseSection><CaseSection title="Tradeoffs & lessons" icon={<BookOpen size={22}/>}><ul>{project.tradeoffs.map(f=><li key={f}>{f}</li>)}</ul></CaseSection></div><div className="case-footer"><Link className="button outline" to="/#projects"><ArrowLeft size={18}/> All projects</Link><Link className="button primary" to="/#contact">Get in touch <ArrowRight size={18}/></Link></div></article>
}
function CaseSection({title,icon,children}:{title:string;icon:ReactNode;children:ReactNode}) {return <section className="case-section"><h2>{icon}{title}</h2>{children}</section>}
function NotFound() { useEffect(()=>{document.title="Page not found | Gopi Tammana"},[]); return <section className="container not-found"><p className="eyebrow"><span/>404</p><h1>Page not found</h1><p>That page doesn't exist. You can explore the portfolio instead.</p><Link className="button primary" to="/">Back to portfolio <ArrowRight size={18}/></Link></section> }
function ScrollManager() {
  const {pathname, hash, key} = useLocation()
  useEffect(()=>{
    if(pathname==='/') document.title='Gopi Tammana | React Software Engineer'
    if(hash) {
      const frame=requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView?.({behavior:'instant'}))
      return ()=>cancelAnimationFrame(frame)
    }
    if(typeof window.scrollTo === 'function') window.scrollTo({top:0,behavior:'instant'})
  },[pathname,hash,key])
  return null
}
export default function App() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><ScrollManager/><Header/><main id="main-content" tabIndex={-1}><Routes><Route path="/" element={<Home/>}/><Route path="/projects/:slug" element={<ProjectPage/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></>
}
