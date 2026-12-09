
function Hero() {
  return (
    <section id="inicio">
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">OLÁ, EU SOU</p>

          <h1>Alécio Júnior</h1>

          <h2 className="hero-role">
            Desenvolvedor e estudante de tecnologia
          </h2>

          <p className="hero-description">
            Transformo ideias em experiências digitais,
            unindo tecnologia, criatividade e desenvolvimento.
          </p>

          <div className="hero-buttons">
            <a href="#projetos" className="hero-button">
              Conheça meus projetos
            </a>

            <a href="#contato" className="hero-button secondary">
              Entre em contato
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-initials">
            <span>AJ</span>
            <div className="hero-decoration"></div>
          </div>

          <p>Desenvolvendo ideias, criando soluções.</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
