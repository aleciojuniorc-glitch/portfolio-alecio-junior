function Habilidades() {
  const habilidades = [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Python',
    'Git e GitHub',
    'Figma',
    'Power BI',
    'UX/UI Design',
  ]

  return (
    <section id="habilidades">
      <div className="habilidades-content">
        <p className="section-subtitle">Conhecimentos</p>

        <h2>Tecnologias e ferramentas</h2>

        <p className="habilidades-description">
          Ferramentas e tecnologias que venho estudando e utilizando
          em meus projetos acadêmicos.
        </p>

        <div className="habilidades-grid">
          {habilidades.map((habilidade) => (
            <div className="habilidade-card" key={habilidade}>
              {habilidade}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Habilidades