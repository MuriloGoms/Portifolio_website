import { ArrowDown, ArrowUpRight, Terminal } from "lucide-react";
import { Button } from "./components/Button.jsx";
import profileImg from "./assets/murilo-profile.jpeg";
import asciiGif from "./assets/portfolio-terminal.gif";

const menu = [
  { id: "sobre", label: "Sobre Mim" },
  { id: "experiencia", label: "Experiência" },
  { id: "formacoes", label: "Formações" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
];

const stacks = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "Git",
];

const jobs = [
  {
    period: "2024 — Atual",
    role: "Desenvolvedor Full Stack",
    company: "Tech Solutions",
    desc: "Desenvolvimento de plataformas web com React e Node.js, liderando a migração para TypeScript.",
  },
  {
    period: "2022 — 2024",
    role: "Desenvolvedor Frontend",
    company: "Agência Pixel",
    desc: "Criação de sites e painéis responsivos para mais de 20 clientes.",
  },
  {
    period: "2021 — 2022",
    role: "Estagiário de Desenvolvimento",
    company: "StartUp Lab",
    desc: "Manutenção de sistemas internos e criação de componentes reutilizáveis.",
  },
];

const education = [
  {
    year: "2020 — 2024",
    title: "Bacharelado em Ciência da Computação",
    place: "Universidade Federal",
  },
  { year: "2023", title: "Especialização em Desenvolvimento Web", place: "Rocketseat" },
  { year: "2022", title: "AWS Cloud Practitioner", place: "Amazon Web Services" },
];

const projects = [
  {
    title: "Finança Fácil",
    desc: "App de controle financeiro pessoal com gráficos e metas mensais.",
    tech: "React · Node.js · PostgreSQL",
  },
  {
    title: "Agenda Pro",
    desc: "Sistema de agendamento online para pequenos negócios.",
    tech: "Next.js · Prisma · Stripe",
  },
  {
    title: "DevBlog",
    desc: "Blog técnico com editor em markdown e busca instantânea.",
    tech: "TypeScript · Tailwind",
  },
  {
    title: "Task Flow",
    desc: "Quadro de tarefas colaborativo atualizado em tempo real.",
    tech: "React · WebSocket",
  },
];

function Prompt({ cmd }) {
  return (
    <p className="text-sm">
      <span className="text-primary">murilo@portfolio</span>
      <span className="text-muted-foreground">:~$</span> {cmd}
    </p>
  );
}

function Section({ id, cmd, title, children }) {
  return (
    <section id={id} className="border-t border-border py-12 md:py-16">
      <Prompt cmd={cmd} />
      <h2 className="mt-4 text-xl font-bold text-primary">
        {title}
        <span className="text-muted-foreground">_</span>
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="sticky top-0 z-50 border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
          <a href="#inicio" className="flex items-center gap-3 text-sm font-bold">
            <Terminal className="size-4" /> mg<span className="text-muted-foreground">/portfolio</span>
          </a>
          <nav aria-label="Navegação principal" className="flex gap-1 overflow-x-auto">
            {menu.map((m) => (
              <Button
                key={m.id}
                asChild
                variant="ghost"
                className="h-auto shrink-0 rounded-none p-[10px] text-xs text-muted-foreground"
              >
                <a href={`#${m.id}`}>{m.label}</a>
              </Button>
            ))}
          </nav>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6">
        <header id="inicio" className="pb-14 pt-10 md:pb-20 md:pt-14">
          <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
            <Prompt cmd="whoami" />
            <span className="text-xs text-muted-foreground">UTF-8 / PT-BR</span>
          </div>
          <div className="terminal-intro">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-30 w-30 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-secondary">
                <img
                  src={profileImg}
                  alt="Minha foto de perfil"
                  className="h-full w-full object-cover"
                  width={120}
                  height={120}
                />
              </div>
              <h1 className="mt-6 w-max text-2xl font-bold">Murilo Gomes</h1>
              <p className="mt-2 w-max text-xs text-muted-foreground">Desenvolvedor Back-end</p>
              <span className="mt-4 w-max text-xs text-muted-foreground">&lt; código, café & ideias /&gt;</span>
            </div>
            <div
              aria-label="Área quadrada para GIF ASCII"
              className="ascii-stage relative flex aspect-square w-full items-center justify-center overflow-hidden border border-border bg-card"
            >
              <img
                src={asciiGif}
                alt="GIF animado de uma caveira em caracteres ASCII"
                className="h-full w-full object-contain"
                width={280}
                height={280}
              />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 border-t border-border pt-7 md:flex-row md:items-end">
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
              Escrevo código e construo produtos digitais.
              <br />
              Do banco de dados à última interface.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="h-auto rounded-none p-[10px]">
                <a href="#projetos">
                  Ver projetos <ArrowDown />
                </a>
              </Button>
              <Button asChild variant="outline" className="h-auto rounded-none p-[10px]">
                <a href="#contato">
                  Fale comigo <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </header>

        <Section id="sobre" cmd="cat sobre.txt" title="Sobre Mim">
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Sou um adimirador da arte de tranformar ideias em algo real usando linhas de código. Gosto de transformar ideias soltas em projetos e aprender cada dia mais, criando sistemas seguros e confiáveis.
            </p>
            <p>
              Nos últimos anos venho me aprimorando, adquirindo conhecimento e desenvolvendo projetos, me desafiando cada vez mais e explorando meus limites 
            </p>
          </div>
          <div className="mt-8">
            <Prompt cmd="ls stacks/" />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {stacks.map((t) => (
              <span key={t}>
                <span className="text-primary">▸</span> {t}
              </span>
            ))}
          </div>
        </Section>

        <Section id="experiencia" cmd="git log --experiencia" title="Experiência">
          <div className="space-y-6 border-l border-border pl-5">
            {jobs.map((j) => (
              <article key={j.role}>
                <p className="text-sm text-primary">* {j.period}</p>
                <h3 className="mt-1 font-bold">
                  {j.role} <span className="font-normal text-muted-foreground">@ {j.company}</span>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{j.desc}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="formacoes" cmd="cat formacoes.log" title="Formações">
          <ul className="space-y-3">
            {education.map((e) => (
              <li key={e.title} className="flex flex-wrap gap-x-4 text-sm">
                <span className="w-28 shrink-0 text-primary">[{e.year}]</span>
                <span className="font-medium">{e.title}</span>
                <span className="text-muted-foreground">— {e.place}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projetos" cmd="ls -la projetos/" title="Projetos">
          <div className="space-y-6">
            {projects.map((p) => (
              <article key={p.title}>
                <h3 className="font-bold">
                  <span className="text-primary">drwxr-xr-x</span> {p.title}/
                </h3>
                <p className="mt-1 pl-4 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <p className="mt-1 pl-4 text-xs text-primary/80">{p.tech}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contato" cmd="./contato.sh" title="Contato">
          <p className="leading-relaxed text-muted-foreground">
            Estou aberto a novos projetos e conversas sobre produto, tecnologia e design.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="h-auto rounded-none p-[10px]">
              <a href="mailto:contato@murilogomes.dev">
                contato@murilogomes.dev <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outline" className="h-auto rounded-none p-[10px]">
              <a href="https://github.com" target="_blank" rel="noreferrer">
                github <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outline" className="h-auto rounded-none p-[10px]">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                linkedin <ArrowUpRight />
              </a>
            </Button>
          </div>
          <p className="mt-10 text-sm">
            <span className="text-primary">murilo@portfolio</span>
            <span className="text-muted-foreground">:~$</span>{" "}
            <span className="cursor-blink inline-block h-4 w-2 translate-y-0.5 bg-primary" />
          </p>
        </Section>
      </main>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © 2026 Murilo Gomes — exit 0
      </footer>
    </div>
  );
}
