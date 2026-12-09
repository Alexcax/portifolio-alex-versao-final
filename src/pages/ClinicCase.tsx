import { Link } from 'react-router-dom'
import { Art } from '../components/Art'
const features = [
  ['01', 'Especialidades e exames', 'Consulta de serviços, procedimentos e valores em um único lugar.'],
  ['02', 'Solicitação de atendimento', 'Seleção de especialidade, dias e turnos para solicitar agendamento.'],
  ['03', 'Meu protocolo', 'Acompanhamento online das solicitações de atendimento.'],
  ['04', 'Painel da recepção', 'Organização e análise das solicitações recebidas.'],
]
export function ClinicCase() {
  return <section className="mx-auto max-w-6xl px-5 py-12 sm:py-20">
    <Link className="inline-flex rounded-full border border-current/20 px-4 py-2 text-sm" to="/projects">← Voltar aos projetos</Link>
    <div className="mt-8 overflow-hidden rounded-3xl bg-[#123b32] p-7 text-white sm:p-12">
      <p className="text-xs font-semibold tracking-widest text-emerald-200">PROJETO 02 / WEB DESIGN</p>
      <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">Clínica Integrada</h1>
      <p className="mt-3 text-xl text-emerald-100">Clínica Ceuma · Atendimento conectado</p>
      <p className="mt-5 max-w-2xl leading-relaxed">Uma plataforma para aproximar pacientes dos serviços das clínicas integradas da Universidade Ceuma, facilitando a consulta de informações e a solicitação de agendamentos.</p>
      <a className="mt-7 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-[#123b32] hover:bg-emerald-100" href="https://projeto-clinica-delta.vercel.app" target="_blank" rel="noopener noreferrer">Acessar projeto ↗</a>
    </div>
    <figure className="mt-8 overflow-hidden rounded-2xl border border-current/15 shadow-xl">
      <div className="flex items-center gap-2 bg-[#e9eee7] px-4 py-3 text-[#123b32]"><span className="h-2.5 w-2.5 rounded-full bg-red-400"/><span className="h-2.5 w-2.5 rounded-full bg-amber-400"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-500"/><span className="ml-3 text-xs">Clínica Ceuma — página inicial</span></div>
      <Art file="clinica-ceuma.webp" className="block h-auto w-full" alt="Interface da Clínica Ceuma com serviços e solicitação de atendimento"/>
      <figcaption className="px-4 py-3 text-sm opacity-80">Interface do portal do paciente.</figcaption>
    </figure>
    <div className="mt-14 grid gap-8 md:grid-cols-2"><div><p className="text-xs font-semibold tracking-widest opacity-70">O DESAFIO</p><h2 className="mt-3 text-3xl font-bold">Informação e cuidado mais acessíveis.</h2></div><p className="leading-relaxed">Centralizar informações sobre especialidades e serviços, simplificar solicitações de atendimento e apoiar a organização da recepção das clínicas-escola.</p></div>
    <h2 className="mt-14 text-2xl font-bold">Principais funcionalidades</h2>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">{features.map(([n,title,description])=><article key={n} className="rounded-2xl border border-current/15 p-6"><span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-900">{n}</span><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed opacity-85">{description}</p></article>)}</div>
    <p className="mt-10 text-sm opacity-75">Desafio Universitário 2026.2 · Protótipo acadêmico, não é um canal oficial de atendimento. Utilize apenas dados fictícios.</p>
  </section>
}
