function Projetos() {
  const projetos = [
    {
      nome: 'TransÁgua',
      descricao:
        'Solução digital voltada à melhoria da gestão operacional no setor de saneamento, facilitando o acompanhamento de atividades, a organização de informações e a tomada de decisões.',
      tecnologia: 'Tecnologia • UX/UI Design',
    },
    {
      nome: 'Plus Mídia',
      descricao:
        'Plataforma de coleta e análise de feedbacks para restaurantes e bares, permitindo acompanhar a satisfação dos clientes por meio de indicadores e dashboards.',
      tecnologia: 'UX/UI Design • Análise de Dados',
    },
    {
      nome: 'Sotaque Digital',
      descricao:
        'Projeto de valorização da cultura local, conectando artesãos ao público por meio de uma plataforma digital de divulgação e fortalecimento do empreendedorismo regional.',
      tecnologia: 'Startup • UX/UI Design',
    },
  ]

  return (
    <section id="projetos">
      <div className="projetos-content">
        <p className="section-subtitle">Meu trabalho</p>

        <h2>Projetos em destaque</h2>

        <p className="projetos-description">
          Conheça algumas soluções e ideias que desenvolvi durante minha
          trajetória acadêmica.
        </p>

        <div className="projetos-grid">
          {projetos.map((projeto) => (
            <article className="projeto-card" key={projeto.nome}>
              <h3>{projeto.nome}</h3>

              <p>{projeto.descricao}</p>

              <span>{projeto.tecnologia}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projetos