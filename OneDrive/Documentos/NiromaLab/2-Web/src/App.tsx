import { useEffect, useState, type ComponentType } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  LayoutGrid,
  Lightbulb,
  Menu,
  MessageCircle,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Users,
  Workflow,
  X,
} from 'lucide-react';

type Icon = ComponentType<{ className?: string }>;

type SectionHeadingProps = {
  kicker: string;
  title: string;
  description?: string;
  centered?: boolean;
};

const WHATSAPP_URL =
  'https://wa.me/51900081262?text=Hola%2C%20quiero%20conversar%20sobre%20mi%20problema.%0AOrigen%3A%20web%20nueva';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Cómo trabajamos', href: '#como' },
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'BEST IA', href: '#bestia' },
  { label: 'Formación', href: '#formacion' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contacto', href: '#contacto' },
];

const PROBLEMAS: Array<{ icon: Icon; color: string; text: string }> = [
  { icon: Workflow, color: 'text-cian', text: 'A veces la causa está en un proceso confuso.' },
  { icon: Search, color: 'text-violeta', text: 'En información que nadie puede consultar a tiempo.' },
  { icon: Activity, color: 'text-rosa', text: 'En una forma de trabajo que ya no responde al crecimiento.' },
  { icon: BarChart3, color: 'text-naranja', text: 'O en decisiones que se toman sin datos confiables.' },
];

const PILARES: Array<{ icon: Icon; color: string; title: string; text: string }> = [
  {
    icon: Search,
    color: 'text-cian',
    title: 'Entender',
    text: 'Escuchamos a las personas, revisamos los procesos y analizamos dónde se origina el problema.',
  },
  {
    icon: Lightbulb,
    color: 'text-violeta',
    title: 'Resolver',
    text: 'Creamos soluciones útiles para tu realidad, no productos genéricos que te obliguen a adaptarte.',
  },
  {
    icon: ShieldCheck,
    color: 'text-rosa',
    title: 'Prevenir',
    text: 'Buscamos que el problema no vuelva a aparecer, dejando mejores procesos, información clara y mayor control.',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Escuchamos tu situación',
    text: 'Conocemos lo que está ocurriendo, qué intentaste resolver y qué consecuencias está generando el problema.',
    color: 'border-cian',
  },
  {
    number: '02',
    title: 'Encontramos la causa raíz',
    text: 'Separamos los síntomas de la verdadera dificultad para no invertir en soluciones que solo maquillan el problema.',
    color: 'border-violeta',
  },
  {
    number: '03',
    title: 'Diseñamos una solución adecuada',
    text: 'Elegimos el camino más conveniente: una herramienta existente, una aplicación sencilla, un sistema personalizado o una mejora de procesos.',
    color: 'border-rosa',
  },
  {
    number: '04',
    title: 'Construimos contigo',
    text: 'Desarrollamos, implementamos y ajustamos la solución con tu equipo, considerando la forma real en que trabajan.',
    color: 'border-naranja',
  },
  {
    number: '05',
    title: 'Dejamos capacidad instalada',
    text: 'Queremos que tengas más orden, claridad y control para seguir avanzando sin depender eternamente de nosotros.',
    color: 'border-amber-400',
  },
];

const SOLUTIONS = [
  {
    id: 'express',
    logo: '/Logo-Apps-Express.webp',
    title: 'Apps Express',
    tag: 'Resuelve una necesidad concreta sin esperar meses',
    text: 'Aplicaciones sencillas, accesibles y listas para usar, pensadas para resolver problemas específicos de gestión y operación. Ideales para empresas que necesitan avanzar rápido sin asumir proyectos grandes ni complejos.',
    quote: 'Una app lista para usar, hecha para lo que haces todos los días.',
    cta: 'Consultar por Apps Express',
    href: WHATSAPP_URL,
    accent: 'border-cian',
  },
  {
    id: 'bestia',
    logo: '/Logo-BEST-IA-rosa-sobre-fondo-oscuro.png',
    title: 'BEST IA',
    tag: 'Convierte más oportunidades en clientes mejor atendidos',
    text: 'Nuestra línea de apps comerciales para captar oportunidades, hacer seguimiento y tomar mejores decisiones. La primera es el Planificador de Ventas, y ya tenemos CRM y facturación.',
    quote: 'Más seguimiento. Menos oportunidades perdidas.',
    cta: 'Landing BEST IA Planificador',
    href: 'https://bestia.niromalab.com/presentacion',
    accent: 'border-rosa',
    price: 'Desde S/ 49 + IGV al mes · 15 usuarios incluidos',
  },
  {
    id: 'sistemas',
    logo: '/Logo-Sistemas-Gestion.webp',
    title: 'Aplicaciones de gestión y sistemas',
    tag: 'Cuando tu operación necesita mayor control',
    text: 'Diseñamos aplicaciones y sistemas para empresas que han crecido y necesitan conectar mejor su información, sus equipos y sus procesos. Reducimos tareas repetitivas, centralizamos datos y te damos una visión más clara del negocio.',
    quote: 'Un sistema a tu medida, hecho para cómo trabaja tu negocio.',
    cta: 'Consultar por aplicaciones',
    href: '#contacto',
    accent: 'border-violeta',
  },
  {
    id: 'presencia',
    logo: '/Logo-Presencia-Digital.webp',
    title: 'Presencia digital que vende',
    tag: 'Haz que tu presencia digital trabaje a favor de tu negocio',
    text: 'Creamos sitios web y experiencias digitales que explican claramente tu propuesta, generan confianza y ayudan a convertir visitantes en oportunidades comerciales.',
    quote: 'Una web que explica lo que haces y da confianza desde el primer vistazo.',
    cta: 'Consultar por presencia digital',
    href: '#contacto',
    accent: 'border-naranja',
  },
];

const DIFERENCIAS: Array<{ icon: Icon; color: string; text: string }> = [
  { icon: Target, color: 'text-cian', text: 'Qué está ocurriendo.' },
  { icon: Search, color: 'text-violeta', text: 'Por qué está ocurriendo.' },
  { icon: Users, color: 'text-rosa', text: 'A quién está afectando.' },
  { icon: Activity, color: 'text-naranja', text: 'Cuánto tiempo o dinero está costando.' },
  { icon: ArrowRight, color: 'text-cian', text: 'Qué debería cambiar para que no vuelva a suceder.' },
];

const CONFIANZA: Array<{ icon: Icon; color: string; text: string }> = [
  { icon: MessageCircle, color: 'text-cian', text: 'Escucha.' },
  { icon: BarChart3, color: 'text-violeta', text: 'Análisis.' },
  { icon: LayoutGrid, color: 'text-rosa', text: 'Tecnología.' },
  { icon: Workflow, color: 'text-naranja', text: 'Diseño de procesos.' },
  { icon: Users, color: 'text-cian', text: 'Acompañamiento.' },
  { icon: Activity, color: 'text-violeta', text: 'Mejora continua.' },
];

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function SectionHeading({ kicker, title, description, centered = false }: SectionHeadingProps) {
  return (
    <div className={`reveal max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <span className="section-kicker">{kicker}</span>
      <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-suave">{description}</p>}
    </div>
  );
}

function NetworkGraphic() {
  return (
    <svg className="network-graphic" viewBox="0 0 720 520" fill="none" aria-hidden="true">
      <g className="network-lines" stroke="currentColor" strokeWidth="1.5">
        <path d="M36 105L208 212L398 82L612 216L690 106" />
        <path d="M208 212L310 432L504 388L612 216" />
        <path d="M398 82L504 388" />
        <path d="M36 105L310 432" />
      </g>
      <g>
        <circle className="network-node node-a" cx="36" cy="105" r="7" />
        <circle className="network-node node-b" cx="208" cy="212" r="6" />
        <circle className="network-node node-c" cx="398" cy="82" r="8" />
        <circle className="network-node node-d" cx="612" cy="216" r="7" />
        <circle className="network-node node-e" cx="690" cy="106" r="6" />
        <circle className="network-node node-f" cx="310" cy="432" r="6" />
        <circle className="network-node node-g" cx="504" cy="388" r="7" />
      </g>
    </svg>
  );
}

function RouteLine() {
  return (
    <div className="route-line" aria-hidden="true">
      <span className="route-dot dot-violet" />
      <span className="route-dot dot-cyan" />
      <span className="route-dot dot-pink" />
      <span className="route-dot dot-orange" />
      <span className="route-pulse" />
    </div>
  );
}

type Theme = 'dark' | 'light';

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';
  return (
    <button type="button" className="theme-toggle" onClick={onToggle} aria-pressed={!isDark} aria-label={isDark ? 'Cambiar a modo día' : 'Cambiar a modo noche'}>
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span>{isDark ? 'Modo día' : 'Modo noche'}</span>
    </button>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = window.localStorage.getItem('niroma-theme');
    return savedTheme === 'light' ? 'light' : 'dark';
  });
  useReveal();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('niroma-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark');

  return (
    <div className="min-h-screen overflow-hidden bg-night font-sans text-texto antialiased">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-linea bg-night/85 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[68px] max-w-7xl items-center gap-5 px-5 py-2 sm:px-6">
          <a href="#inicio" className="flex shrink-0 items-center gap-2.5" aria-label="NiromaLab, inicio">
            <img src="/Logo-NiromaLab-circular-sin-fondo.svg" alt="NiromaLab" className="h-11 w-11" />
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Niroma<span className="bg-gradient-to-r from-lab-a to-lab-b bg-clip-text text-transparent">Lab</span>
            </span>
          </a>
          <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label="Principal">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="rounded-lg px-3 py-2 text-sm text-suave transition-colors hover:bg-white/5 hover:text-white">
                {link.label}
              </a>
            ))}
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ml-3 rounded-xl bg-gradient-to-r from-lab-a to-lab-b px-5 py-2.5 text-sm font-semibold text-night shadow-lg shadow-lab-a/25 transition-all hover:shadow-xl hover:shadow-lab-a/40">
              Conversemos
            </a>
          </nav>
          <button className="ml-auto flex h-11 w-11 items-center justify-center rounded-xl border border-linea2 bg-white/5 text-white xl:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-linea bg-night px-5 pb-5 pt-4 xl:hidden">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="block py-2.5 text-sm text-suave">
                {link.label}
              </a>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="mt-3 block rounded-xl bg-gradient-to-r from-lab-a to-lab-b px-5 py-3 text-center text-sm font-semibold text-night">
              Conversemos sobre tu problema
            </a>
          </div>
        )}
      </header>

      <main>
        <section id="inicio" className="hero-section relative overflow-hidden pt-32 sm:pt-40">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow hero-glow-left" />
          <div className="hero-glow hero-glow-right" />
          <NetworkGraphic />
          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.75fr)] lg:pb-28">
            <div className="max-w-3xl">
              <p className="animate-fade-up section-kicker">Tecnología y soluciones empresariales con propósito</p>
              <h1 className="animate-fade-up mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl" style={{ animationDelay: '0.08s' }}>
                Resolvemos el problema de raíz para que tu negocio pueda avanzar cada vez más
              </h1>
              <p className="animate-fade-up mt-7 max-w-2xl text-lg leading-relaxed text-suave sm:text-xl" style={{ animationDelay: '0.16s' }}>
                En NiromaLab trabajamos junto a las empresas para entender qué las está frenando, encontrar la causa real del problema y construir soluciones que funcionen en su día a día.
              </p>
              <p className="animate-fade-up mt-4 max-w-2xl text-lg leading-relaxed text-suave" style={{ animationDelay: '0.22s' }}>
                No se trata de agregar más herramientas. Se trata de eliminar obstáculos, ordenar la operación y ayudarte a crecer con mayor claridad y control.
              </p>
              <div className="animate-fade-up mt-9 flex flex-wrap gap-3" style={{ animationDelay: '0.3s' }}>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-lab-a to-lab-b px-7 py-3.5 font-semibold text-night shadow-lg shadow-lab-a/30 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-lab-a/45">
                  Conversemos sobre tu problema
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#como" className="inline-flex min-h-13 items-center justify-center rounded-xl border border-linea2 px-7 py-3.5 font-semibold text-texto transition-all hover:-translate-y-1 hover:border-cian hover:bg-white/5">
                  Conoce cómo trabajamos
                </a>
              </div>
              <p className="mt-5 text-sm text-suave">Sin tecnicismos innecesarios. Sin soluciones genéricas. Sin venderte algo que no necesitas.</p>
            </div>
            <div className="hero-brand-mark relative mx-auto w-full max-w-[430px]" aria-label="Logo de NiromaLab">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-logo-panel">
                <img src="/Logo-NiromaLab-circular-sin-fondo.svg" alt="Logo circular de NiromaLab" className="hero-logo-image" />
              </div>
              <div className="hero-badge badge-one"><Sparkles className="h-4 w-4 text-violeta" /> Diagnóstico</div>
              <div className="hero-badge badge-two"><Activity className="h-4 w-4 text-cian" /> Causa raíz</div>
            </div>
          </div>
        </section>

        <RouteLine />

        <section id="problema" className="border-y border-linea bg-night-2 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionHeading kicker="Antes de recomendarte algo" title="Muchas empresas intentan resolver síntomas, no el motivo del dolor" description="Cuando las ventas se pierden, el equipo no hace seguimiento, la información está desordenada o las tareas consumen demasiado tiempo, es común buscar una herramienta rápida. Pero una aplicación por sí sola no siempre resuelve el problema." />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROBLEMAS.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <article key={item.text} className="reveal visual-card group" style={{ transitionDelay: `${index * 70}ms` }}>
                    <span className={`visual-icon ${item.color}`}><IconComponent className="h-6 w-6" /></span>
                    <p className="mt-5 text-base leading-relaxed text-texto">{item.text}</p>
                    <span className="card-arrow"><ArrowRight className="h-4 w-4" /></span>
                  </article>
                );
              })}
            </div>
            <p className="reveal mt-10 max-w-2xl font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">Antes de recomendarte una solución, queremos entender qué está ocurriendo realmente.</p>
          </div>
        </section>

        <section id="valor" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionHeading kicker="Nuestra propuesta" title="Te acompañamos a entender, sistematizar y transformar tu negocio" description="Nos involucramos contigo para comprender cómo funciona tu empresa, dónde aparecen los bloqueos y qué impacto tienen en tus resultados. A partir de ahí, diseñamos una solución práctica y proporcional a tus necesidades." />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {PILARES.map((pillar, index) => {
                const IconComponent = pillar.icon;
                return (
                  <article key={pillar.title} className="reveal pillar-card" style={{ transitionDelay: `${index * 90}ms` }}>
                    <span className={`visual-icon ${pillar.color}`}><IconComponent className="h-6 w-6" /></span>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-3 leading-relaxed text-suave">{pillar.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="como" className="border-y border-linea bg-night-2 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionHeading kicker="Cómo trabajamos" title="No llegamos con una respuesta prefabricada" description="Cada empresa tiene una historia, una forma de trabajar y desafíos diferentes. Por eso nuestro punto de partida no es la herramienta: es la conversación." />
            <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {STEPS.map((step, index) => (
                <li key={step.number} className={`reveal step-card ${step.color}`} style={{ transitionDelay: `${index * 70}ms` }}>
                  <span className="step-number">{step.number}</span>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-suave">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="soluciones" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionHeading kicker="Soluciones" title="Soluciones para los problemas que realmente afectan tu negocio" description="No todas las empresas necesitan lo mismo. Por eso nuestras soluciones se adaptan al nivel de madurez, urgencia y complejidad de cada negocio." />
            <div className="mt-12 space-y-6">
              {SOLUTIONS.map((solution, index) => (
                <article key={solution.id} id={solution.id} className={`reveal solution-block ${solution.accent}`} style={{ transitionDelay: `${index * 70}ms` }}>
                  <div className="solution-copy">
                    <div className="flex items-center gap-4">
                      <span className="solution-logo"><img src={solution.logo} alt={`Logo de ${solution.title}`} /></span>
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">{solution.title}</h3>
                        <p className="mt-1 text-sm text-suave">{solution.tag}</p>
                      </div>
                    </div>
                    <p className="mt-6 leading-relaxed text-suave">{solution.text}</p>
                    <a href={solution.href} target={solution.href.startsWith('http') ? '_blank' : undefined} rel={solution.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cian transition-colors hover:text-white">
                      {solution.cta}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                  <div className={`solution-visual ${solution.id === 'bestia' ? 'bestia-visual' : ''}`}>
                    <div className="visual-rings" aria-hidden="true" />
                    <img src={solution.logo} alt="" className="solution-feature-logo" />
                    <p className="solution-quote">{solution.quote}</p>
                    {solution.price && <p className="mt-3 text-center text-sm font-semibold text-rosa">{solution.price}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="collage-section" aria-hidden="true">
          <div className="floating-window window-one" />
          <div className="floating-window window-two" />
          <div className="floating-window window-three" />
          <div className="floating-window window-four" />
          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
            <p className="max-w-xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">Tus herramientas, ordenadas alrededor de tu negocio.</p>
            <p className="mt-5 max-w-xl text-lg text-suave">Apps, sistemas y procesos pensados para cómo trabaja tu equipo, no al revés.</p>
          </div>
        </section>

        <section id="diferencia" className="border-y border-linea bg-night-2 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionHeading kicker="Nuestro diferencial" title="Poner tecnología encima de un proceso confuso no siempre lo mejora" description="Muchas veces solo hace que el desorden sea más rápido y más difícil de corregir. Por eso primero buscamos claridad:" />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {DIFERENCIAS.map((item, index) => {
                const IconComponent = item.icon;
                return <div key={item.text} className="reveal mini-card" style={{ transitionDelay: `${index * 60}ms` }}><IconComponent className={`h-7 w-7 ${item.color}`} /><span>{item.text}</span></div>;
              })}
            </div>
            <div className="reveal mt-12 flex flex-col items-start gap-4 border-l-2 border-cian pl-6 sm:pl-8">
              <p className="text-lg text-suave">Después elegimos la tecnología adecuada.</p>
              <p className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">La tecnología debe adaptarse al problema de tu empresa, no tu empresa a la tecnología.</p>
            </div>
          </div>
        </section>

        <section id="confianza" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionHeading kicker="Cómo nos relacionamos" title="Trabajamos como parte de tu equipo" description="No queremos ser un proveedor que entrega una herramienta y desaparece. Queremos entender tu negocio, ayudarte a tomar mejores decisiones y construir contigo una solución que pueda ser utilizada, sostenida y mejorada por tu equipo." />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CONFIANZA.map((item, index) => {
                const IconComponent = item.icon;
                return <div key={item.text} className="reveal mini-card" style={{ transitionDelay: `${index * 60}ms` }}><IconComponent className={`h-7 w-7 ${item.color}`} /><span>{item.text}</span></div>;
              })}
            </div>
            <p className="reveal mt-12 border-l-2 border-violeta pl-6 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">Tu problema no es una interrupción de nuestro trabajo. Es el punto de partida.</p>
          </div>
        </section>

        <section id="formacion" className="border-y border-linea bg-gradient-to-br from-rosa/10 via-night-2 to-lab-a/10 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_0.7fr]">
            <div>
              <SectionHeading kicker="Formación práctica" title="Aprende a usar la tecnología para resolver problemas reales" description="Acompañamos a emprendedores y equipos que quieren aplicar inteligencia artificial y herramientas digitales de manera práctica, segura y útil para su negocio. No se trata de seguir tendencias. Se trata de aprender a usar la tecnología cuando realmente puede ahorrar tiempo, mejorar decisiones o aumentar resultados." />
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-lab-a to-lab-b px-7 py-3.5 font-semibold text-night shadow-lg shadow-lab-a/25 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-lab-a/40"><BookOpen className="h-5 w-5" />Consultar por los cursos</a>
            </div>
            <div className="reveal learning-panel">
              <div className="learning-top"><span /><span /><span /></div>
              {['Diagnóstico de procesos', 'Herramientas para decidir mejor', 'Automatización práctica'].map((item, index) => <div key={item} className="learning-row"><span className={`learning-check check-${index}`}><CheckCircle2 className="h-4 w-4" /></span><span>{item}</span><span className="learning-bar" /></div>)}
              <p className="mt-6 font-display text-xl font-semibold text-white">Aprender haciendo, con casos de tu negocio.</p>
            </div>
          </div>
        </section>

        <section id="contacto" className="py-24 sm:py-32">
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
            <div className="reveal">
              <span className="section-kicker">El primer paso es una conversación</span>
              <h2 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">Cuéntanos qué está frenando a tu empresa</h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-suave">No necesitas tener claro qué aplicación necesitas. Cuéntanos qué está pasando, qué te preocupa o qué proceso ya no está funcionando como debería. Te ayudaremos a ordenar el problema e identificar el camino más adecuado.</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-7 py-3.5 font-semibold text-night shadow-lg shadow-whatsapp/20 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-whatsapp/35"><MessageCircle className="h-5 w-5" />Quiero conversar sobre mi problema</a>
                <a href="mailto:consultas@niromalab.com" className="inline-flex items-center rounded-xl border border-linea2 px-7 py-3.5 font-semibold text-texto transition-all hover:-translate-y-1 hover:border-cian hover:bg-white/5">Escribir por correo</a>
              </div>
              <p className="mt-6 text-sm text-suave">Primera conversación clara y sin compromiso. Te hablaremos en un lenguaje sencillo.</p>
            </div>
          </div>
        </section>

        <section id="blog" className="border-y border-linea bg-night-2 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionHeading kicker="Ideas prácticas" title="Pensar mejor el problema antes de elegir la herramienta" description="Algunas ideas para encontrar la causa de un problema y reconocer cuándo la tecnología sí puede ayudar." />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <details className="reveal article-card group"><summary><span className="article-tag">Diagnóstico</span><h3>¿Es un síntoma o la causa?</h3><ChevronDown className="article-chevron" /></summary><p>Los pagos atrasados, las ventas que se caen o los clientes que no vuelven suelen aparecer al final de un proceso. Antes de elegir una herramienta, conviene preguntar qué pasó justo antes. Esa pregunta suele mostrar dónde empieza el problema.</p></details>
              <details className="reveal article-card group"><summary><span className="article-tag">Claridad</span><h3>Antes de comprar un software, mira tu proceso</h3><ChevronDown className="article-chevron" /></summary><p>Una aplicación automatiza lo que ya funciona. Si el proceso está confuso, la aplicación repite esa confusión más rápido. Por eso conviene empezar por entender cómo se mueve la información, quién la toca y en qué punto se pierde.</p></details>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-linea bg-night-2 py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-6 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <a href="#inicio" className="flex items-center gap-2.5"><img src="/Logo-NiromaLab-circular-sin-fondo.svg" alt="NiromaLab" className="h-10 w-10" /><span className="font-display text-xl font-bold text-white">Niroma<span className="bg-gradient-to-r from-lab-a to-lab-b bg-clip-text text-transparent">Lab</span></span></a>
            <p className="mt-4 text-sm leading-relaxed text-suave">Ayudamos a las empresas a encontrar la causa real de sus problemas y construir soluciones tecnológicas que les permitan trabajar mejor, crecer con orden y evitar que las mismas dificultades vuelvan a aparecer.</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:gap-20">
            <div><h4 className="text-sm font-semibold uppercase tracking-wider text-white">Explora</h4><ul className="mt-4 space-y-2.5">{NAV_LINKS.slice(1, 5).map((link) => <li key={link.href}><a href={link.href} className="text-sm text-suave transition-colors hover:text-white">{link.label}</a></li>)}</ul></div>
            <div><h4 className="text-sm font-semibold uppercase tracking-wider text-white">Contacto</h4><ul className="mt-4 space-y-2.5 text-sm text-suave"><li><a href="mailto:consultas@niromalab.com" className="transition-colors hover:text-white">consultas@niromalab.com</a></li><li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">WhatsApp</a></li><li>Perú</li></ul></div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-linea px-5 pt-6 text-center text-xs text-suave sm:px-6">© {new Date().getFullYear()} NiromaLab. Menos parches. Más claridad. Mejores soluciones.</div>
      </footer>

      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="floating-whatsapp" aria-label="Chat con NiromaLab por WhatsApp"><MessageCircle className="h-5 w-5" /><span>Chat con NiromaLab</span></a>
    </div>
  );
}

export default App;
