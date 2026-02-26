import React, { useEffect, useMemo, useState } from 'react';

const copy = {
  es: {
    nav: ['Servicios', 'Proceso', 'Asociate', 'Contacto'],
    ctaPrimary: 'Agenda una llamada',
    heroTag: 'Software + IA para empresas que quieren escalar',
    heroTitle: 'Desarrollamos productos digitales que venden, automatizan y crecen contigo.',
    heroBody:
      'Veltrix diseña e implementa soluciones de software personalizadas: inteligencia artificial, auditoria tecnica, arquitectura de bases de datos, plataformas web y apps moviles.',
    metrics: [
      { label: 'Enfoque', value: 'End-to-End' },
      { label: 'Tiempo de respuesta', value: '< 24h' },
      { label: 'Entrega', value: 'Agil y escalable' }
    ],
    servicesTitle: 'Servicios principales',
    servicesBody: 'Combinamos estrategia, ingenieria y diseno para construir sistemas robustos.',
    services: [
      {
        name: 'Software personalizado',
        desc: 'Aplicaciones a medida enfocadas en productividad, ventas y operaciones.'
      },
      {
        name: 'Inteligencia artificial',
        desc: 'Automatizacion de procesos, asistentes inteligentes y analitica avanzada.'
      },
      {
        name: 'Auditoria tecnica',
        desc: 'Evaluacion de seguridad, rendimiento y calidad para reducir riesgos.'
      },
      {
        name: 'Bases de datos',
        desc: 'Diseno y optimizacion de esquemas SQL/NoSQL para alto rendimiento.'
      },
      {
        name: 'Paginas web',
        desc: 'Sitios y plataformas modernas, rapidas y orientadas a conversion.'
      },
      {
        name: 'Apps moviles',
        desc: 'Experiencias iOS/Android fluidas, mantenibles y conectadas a tu negocio.'
      }
    ],
    processTitle: 'Como trabajamos',
    process: [
      {
        step: '01',
        title: 'Diagnostico',
        desc: 'Definimos objetivos, alcance y arquitectura ideal para tu negocio.'
      },
      {
        step: '02',
        title: 'Construccion',
        desc: 'Desarrollamos con iteraciones cortas, feedback continuo y entregables reales.'
      },
      {
        step: '03',
        title: 'Escalamiento',
        desc: 'Monitoreamos, optimizamos y evolucionamos tu plataforma a largo plazo.'
      }
    ],
    partnerTitle: 'Quieres formar parte de Veltrix?',
    partnerBody:
      'Buscamos aliados comerciales para traer clientes, mientras Veltrix ejecuta toda la parte tecnica: analisis, desarrollo, entrega y soporte.',
    partnerPoints: [
      'Tu te enfocas en vender y en relacionarte con el cliente.',
      'Nosotros construimos la solucion tecnica completa de punta a punta.',
      'Te damos un precio base y tu defines el precio final al cliente.',
      'Modelo ideal para agencias, freelancers y equipos comerciales.'
    ],
    partnerPrimary: 'Quiero asociarme',
    partnerSecondary: 'Hablar por WhatsApp',
    contactTitle: 'Hablemos de tu proyecto',
    contactBody: 'Escribenos y te respondemos con una propuesta tecnica en menos de 24 horas.',
    contacts: [
      { label: 'Email', value: 'rodlemus03@gmail.com', href: 'mailto:rodlemus03@gmail.com' },
      { label: 'Telefono', value: '+502 3042 6422', href: 'tel:+50230426422' },
      { label: 'WhatsApp', value: '+502 3042 6422', href: 'https://wa.me/50230426422' },
      { label: 'LinkedIn', value: 'linkedin.com/company/software-veltrix', href: 'https://www.linkedin.com/company/software-veltrix/about/' }
    ],
    whatsappFloat: 'Escribenos por WhatsApp',
    footer: 'Veltrix. Tecnologia hecha para crecer negocios.'
  },
  en: {
    nav: ['Services', 'Process', 'Partner', 'Contact'],
    ctaPrimary: 'Book a call',
    heroTag: 'Software + AI for businesses ready to scale',
    heroTitle: 'We build digital products that sell, automate and grow with you.',
    heroBody:
      'Veltrix designs and delivers tailored software solutions: artificial intelligence, technical audits, database architecture, web platforms and mobile apps.',
    metrics: [
      { label: 'Approach', value: 'End-to-End' },
      { label: 'Response time', value: '< 24h' },
      { label: 'Delivery', value: 'Agile and scalable' }
    ],
    servicesTitle: 'Core services',
    servicesBody: 'We blend strategy, engineering and design to build resilient systems.',
    services: [
      {
        name: 'Custom software',
        desc: 'Tailored applications focused on productivity, sales and operations.'
      },
      {
        name: 'Artificial intelligence',
        desc: 'Process automation, intelligent assistants and advanced analytics.'
      },
      {
        name: 'Technical auditing',
        desc: 'Security, performance and quality assessments to reduce risk.'
      },
      {
        name: 'Databases',
        desc: 'SQL/NoSQL schema design and optimization for high performance.'
      },
      {
        name: 'Web platforms',
        desc: 'Modern, fast websites and platforms built for conversion.'
      },
      {
        name: 'Mobile apps',
        desc: 'Smooth iOS/Android experiences connected to your business stack.'
      }
    ],
    processTitle: 'How we work',
    process: [
      {
        step: '01',
        title: 'Discovery',
        desc: 'We define goals, scope and the right architecture for your business.'
      },
      {
        step: '02',
        title: 'Build',
        desc: 'We develop in short cycles with continuous feedback and tangible milestones.'
      },
      {
        step: '03',
        title: 'Scale',
        desc: 'We monitor, optimize and evolve your platform for long-term growth.'
      }
    ],
    partnerTitle: 'Want to be part of Veltrix?',
    partnerBody:
      'We are looking for commercial partners to bring clients, while Veltrix handles the full technical side: analysis, development, delivery and support.',
    partnerPoints: [
      'You focus on sales and client relationships.',
      'We build the complete technical solution end-to-end.',
      'We give you a base price and you set your final client price.',
      'A strong model for agencies, freelancers and sales teams.'
    ],
    partnerPrimary: 'I want to partner',
    partnerSecondary: 'Chat on WhatsApp',
    contactTitle: "Let's talk about your project",
    contactBody: 'Send us a message and get a technical proposal in less than 24 hours.',
    contacts: [
      { label: 'Email', value: 'rodlemus03@gmail.com', href: 'mailto:rodlemus03@gmail.com' },
      { label: 'Phone', value: '+502 3042 6422', href: 'tel:+50230426422' },
      { label: 'WhatsApp', value: '+502 3042 6422', href: 'https://wa.me/50230426422' },
      { label: 'LinkedIn', value: 'linkedin.com/company/software-veltrix', href: 'https://www.linkedin.com/company/software-veltrix/about/' }
    ],
    whatsappFloat: 'Chat on WhatsApp',
    footer: 'Veltrix. Technology built to grow businesses.'
  }
};

const getPreferredTheme = () => {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('veltrix-theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const getPreferredLang = () => {
  if (typeof window === 'undefined') return 'es';
  const stored = window.localStorage.getItem('veltrix-lang');
  if (stored === 'es' || stored === 'en') return stored;
  return window.navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
};

export default function App() {
  const [theme, setTheme] = useState(getPreferredTheme);
  const [lang, setLang] = useState(getPreferredLang);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('veltrix-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    window.localStorage.setItem('veltrix-lang', lang);
  }, [lang]);

  const t = useMemo(() => copy[lang], [lang]);

  return (
    <div className="page-shell">
      <div className="background-layer" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Veltrix home">
          <img src="/logoVeltrix.png" alt="Veltrix logo" />
          <span>VELTRIX</span>
        </a>

        <nav className="nav-links">
          <a href="#services">{t.nav[0]}</a>
          <a href="#process">{t.nav[1]}</a>
          <a href="#partner">{t.nav[2]}</a>
          <a href="#contact">{t.nav[3]}</a>
        </nav>

        <div className="controls">
          <button
            type="button"
            className="control"
            onClick={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
            aria-label="Toggle language"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            className="control"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle color mode"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section">
          <p className="hero-tag">{t.heroTag}</p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-body">{t.heroBody}</p>

          <div className="hero-actions">
            <a className="btn primary" href="#contact">
              {t.ctaPrimary}
            </a>
          </div>

          <div className="metrics-grid">
            {t.metrics.map((item) => (
              <article key={item.label} className="metric-card">
                <p>{item.label}</p>
                <strong>{item.value}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="section">
          <div className="section-head">
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesBody}</p>
          </div>

          <div className="service-grid">
            {t.services.map((service) => (
              <article key={service.name} className="service-card">
                <h3>{service.name}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="section">
          <div className="section-head">
            <h2>{t.processTitle}</h2>
          </div>

          <div className="timeline">
            {t.process.map((phase) => (
              <article key={phase.step} className="timeline-card">
                <span>{phase.step}</span>
                <h3>{phase.title}</h3>
                <p>{phase.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="partner" className="section partner-panel">
          <div className="section-head">
            <h2>{t.partnerTitle}</h2>
            <p>{t.partnerBody}</p>
          </div>

          <div className="partner-grid">
            {t.partnerPoints.map((point, index) => (
              <article key={point} className="partner-card">
                <span className="partner-index">{index + 1}</span>
                <p>{point}</p>
              </article>
            ))}
          </div>

          <div className="hero-actions">
            <a className="btn primary" href="mailto:rodlemus03@gmail.com?subject=Quiero%20asociarme%20con%20Veltrix">
              {t.partnerPrimary}
            </a>
            <a className="btn secondary" href="https://wa.me/50230426422" target="_blank" rel="noreferrer">
              {t.partnerSecondary}
            </a>
          </div>
        </section>

        <section id="contact" className="section contact-panel">
          <div>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactBody}</p>
          </div>
          <div className="contact-list">
            {t.contacts.map((contact) => (
              <a key={contact.label} href={contact.href} target="_blank" rel="noreferrer">
                <span>{contact.label}</span>
                <strong>{contact.value}</strong>
              </a>
            ))}
          </div>
        </section>
      </main>

      <a
        className="whatsapp-float"
        href="https://wa.me/50230426422"
        target="_blank"
        rel="noreferrer"
        aria-label={t.whatsappFloat}
      >
        WA
      </a>

      <footer>{t.footer}</footer>
    </div>
  );
}
