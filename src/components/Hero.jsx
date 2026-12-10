function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title">
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">Olá, eu sou</p>

          <h1 id="hero-title">Alécio Júnior</h1>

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
          <div className="workstation" aria-hidden="true">
            <div className="workstation-grid" />
            <div className="workstation-glow" />
            <div className="workstation-back" />
            <div className="workstation-screen">
              <div className="window-bar"><i /><i /><i /></div>
              <div className="workstation-editor">
                <div className="editor-sidebar"><i /><i /><i /><i /></div>
                <div className="editor-canvas">
                  <div className="editor-monogram">AJ<span>.</span></div>
                </div>
              </div>
              <div className="editor-status" />
            </div>
            <div className="workstation-terminal">
              <div className="window-bar"><i /><i /><i /></div>
              <div className="terminal-lines"><i /><i /><i /><i /></div>
            </div>
            <div className="workstation-base" />
          </div>

          <p className="hero-caption">Desenvolvendo ideias, criando soluções.</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
