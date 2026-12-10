function Projetos() {
  const projetos = [
    {
      nome: 'TransÁgua',
      capa: 'transagua',
      descricao:
        'Solução digital voltada à melhoria da gestão operacional no setor de saneamento, facilitando o acompanhamento de atividades, a organização de informações e a tomada de decisões.',
      tecnologia: 'Tecnologia • UX/UI Design',
    },
    {
      nome: 'Plus Mídia',
      capa: 'plus-midia',
      descricao:
        'Plataforma de coleta e análise de feedbacks para restaurantes e bares, permitindo acompanhar a satisfação dos clientes por meio de indicadores e dashboards.',
      tecnologia: 'UX/UI Design • Análise de Dados',
    },
    {
      nome: 'Sotaque Digital',
      capa: 'sotaque',
      descricao:
        'Projeto de valorização da cultura local, conectando artesãos ao público por meio de uma plataforma digital de divulgação e fortalecimento do empreendedorismo regional.',
      tecnologia: 'Startup • UX/UI Design',
    },
  ]

  return (
    <section id="projetos" aria-labelledby="projetos-title">
      <div className="projetos-content">
        <div className="project-heading">
          <h2 id="projetos-title">Projetos em destaque</h2>
          <p className="projetos-description">
            Conheça algumas soluções e ideias que desenvolvi durante minha
            trajetória acadêmica.
          </p>
        </div>

        <div className="projetos-grid">
          {projetos.map((projeto) => (
            <article className="projeto-card" key={projeto.nome}>
              <div className={`projeto-cover ${projeto.capa}`} aria-hidden="true">
                <div className="project-mockup">
                  <div className="window-bar"><i /><i /><i /></div>
                  <div className="mockup-content"><i /><i /><i /><i /></div>
                </div>
              </div>
              <div className="projeto-card-content">
                <h3>{projeto.nome}</h3>
                <p>{projeto.descricao}</p>
                <ul className="project-tags" aria-label="Áreas do projeto">
                  {projeto.tecnologia.split(' • ').map((tecnologia) => (
                    <li key={tecnologia}>{tecnologia}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projetos
