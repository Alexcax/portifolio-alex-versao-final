import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Art } from '../components/Art'
import { filters } from '../data'
export function Projects() {
 const [selected,onSelect]=useState<(typeof filters)[number]>('Best Works')
  return (
    <section id="project" className="projects text-center" aria-labelledby="projects-heading">
      <div className="filters inline-flex flex-wrap justify-center" role="group" aria-label="Categorias de projeto">
        {filters.map((filter) => (
          <button key={filter} type="button" aria-pressed={selected === filter} onClick={() => onSelect(filter)}>{filter}</button>
        ))}
      </div>
      <h2 id="projects-heading" className="section-title">PERSONAL PROJECT</h2>
      <div className="project-results flex flex-wrap justify-center gap-6" aria-live="polite">
        {selected === 'Desktop App UI' ? (
          <p className="empty-projects">Nenhum projeto nesta categoria.</p>
        ) : (
          <Link className="project-card mx-auto block text-left" to="/projects/finance-plus" data-node-id="26:107">
            <Art file="0bcdd.png" className="project-thumb" alt="Prévia do dashboard Finance+ em desktop e celular" />
            <h3 className="text-center">App: Finance+</h3>
            <p>O Finance+ é uma aplicação web de organização financeira que ajuda o usuário a controlar seus gastos, acompanhar receitas e despesas, definir orçamentos e visualizar sua situação financeira por meio de gráficos e relatórios.</p>
          </Link>
        )}
        {(selected === 'Best Works' || selected === 'Web UI') && <Link className="project-card mx-auto block text-left" to="/projects/clinica-integrada"><Art file="clinica-ceuma.webp" className="project-thumb rounded-xl object-cover" alt="Página inicial da Clínica Ceuma" /><h3 className="text-center">Clínica Integrada</h3><p>Plataforma web para consultar especialidades, procedimentos e valores das clínicas integradas da Universidade Ceuma, solicitar agendamentos e acompanhar o atendimento por protocolo.</p></Link>}
      </div>
    </section>
  )
}

