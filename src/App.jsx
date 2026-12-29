const skills = ['React','Laravel','Node.js','PHP','JavaScript','MySQL','MongoDB','WordPress','WooCommerce','Elementor','REST APIs','HTML & CSS','Bootstrap','Tailwind CSS','Git & GitHub','Figma']

const services = [
  ['Websites & Web Apps', 'Fast, responsive websites and custom web applications built with React, Laravel and Node.js.'],
  ['Admin Dashboards & CRM', 'Dashboards, CRM and management systems with charts, roles, search and reports.'],
  ['WooCommerce Stores', 'Online stores ready to sell — products, payments, shipping and order management set up.'],
  ['APIs & Integrations', 'REST APIs and third-party integrations connecting your site with payment, CRM and other tools.'],
  ['Booking Systems', 'Booking systems and customer portals for clinics, venues and service businesses.'],
  ['Redesign & Maintenance', 'Redesigns, speed improvements, bug fixes and ongoing maintenance.'],
]

const projects = [
  ['Rollrasen Wullengerd', 'WordPress', 'Landscaping and turf business site with service showcase, gallery and lead-generation forms.'],
  ['Seaphoria Yachts', 'WordPress · WooCommerce', 'Luxury yacht charter platform with listings, booking system and premium branding.'],
  ['Better Bodies Medispa', 'Shopify', 'Australian medispa store with service catalog, online booking and email automation.'],
  ['Eman Connect', 'WordPress', 'Software company website with service showcases, team profiles and portfolio sections.'],
  ['eData Inferno', 'WordPress · Elementor', 'Data services company site with animated sections and SEO-optimized content.'],
  ['Preston Peak Functions', 'WordPress', 'Australian events venue website with gallery, packages and enquiry system.'],
  ['Kids Comedy Club', 'WordPress', 'Children entertainment site with show schedules and online booking.'],
  ['Book Illustration Factory', 'WordPress · WooCommerce', 'Illustration studio portfolio with gallery, packages and client portal.'],
  ['Ipanema Clinic', 'WordPress', 'Multilingual medical aesthetics clinic site with appointment booking.'],
  ['SG Smart Cleaning', 'WordPress', 'Cleaning services site with quote calculator, reviews and automated booking.'],
  ['Naseem CRM Dashboard', 'React', 'Admin dashboard with sales charts, customer management, search and filters.'],
]

const experience = [
  ['Backend Developer', 'BrainXSolutions', 'Jun 2026 — Present', 'Building PHP/Laravel and MySQL applications, admin panels and REST APIs.'],
  ['Web Developer', 'DevOcean Technologies', 'Aug 2024 — Feb 2025', 'Delivered 10+ client websites — WordPress, WooCommerce, React frontends and PHP backends.'],
]

export default function App() {
  return (
    <>
      <nav>
        <strong>Muhammad Naseem</strong>
        <div>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="cta">Hire Me</a>
        </div>
      </nav>
      <header>
        <p className="tag">Full Stack Developer · Islamabad, Pakistan</p>
        <h1>I build websites and web apps that grow your business.</h1>
        <p className="sub">React frontends, Laravel and Node.js backends, and WordPress/WooCommerce stores — from idea to launch, with clean code and clear communication.</p>
        <div className="actions">
          <a className="btn" href="https://wa.me/923168495561">Start a Project on WhatsApp</a>
          <a className="btn ghost" href="#projects">View My Work</a>
        </div>
        <div className="stats">
          <div><strong>1+</strong><span>Year Experience</span></div>
          <div><strong>10+</strong><span>Projects Delivered</span></div>
          <div><strong>React · Laravel</strong><span>Core Stack</span></div>
        </div>
      </header>
      <section>
        <h2>Technical Skills</h2>
        <div className="chips">{skills.map((s) => <span key={s}>{s}</span>)}</div>
      </section>
      <section id="services">
        <h2>Services I Offer</h2>
        <div className="grid">{services.map(([t, d]) => (<article key={t}><h3>{t}</h3><p>{d}</p></article>))}</div>
      </section>
      <section id="projects">
        <h2>Live Projects Delivered</h2>
        <div className="grid">{projects.map(([t, tech, d]) => (<article key={t}><em>{tech}</em><h3>{t}</h3><p>{d}</p></article>))}</div>
      </section>
      <section id="experience">
        <h2>Work History</h2>
        {experience.map(([role, company, period, d]) => (
          <article key={company} className="job">
            <div><h3>{role}</h3><p>{company}</p></div>
            <span>{period}</span>
            <p>{d}</p>
          </article>
        ))}
        <article className="job">
          <div><h3>BS Software Engineering</h3><p>SZABIST Islamabad</p></div>
          <span>2022 — 2026</span>
          <p>Final-year project: Adaptive AI Tour Genius.</p>
        </article>
      </section>
      <section id="contact" className="contact">
        <h2>Let's Work Together</h2>
        <p>Open to freelance projects and full-time roles. Message me before ordering and I will confirm scope, price and timeline.</p>
        <div className="actions">
          <a className="btn" href="https://wa.me/923168495561">WhatsApp: +92 316 8495561</a>
          <a className="btn ghost" href="mailto:naseemaasi160@gmail.com">naseemaasi160@gmail.com</a>
          <a className="btn ghost" href="https://github.com/muhammadnaseem160">GitHub</a>
        </div>
      </section>
      <footer>© 2026 Muhammad Naseem · Full Stack Developer · Islamabad, Pakistan</footer>
    </>
  )
}
