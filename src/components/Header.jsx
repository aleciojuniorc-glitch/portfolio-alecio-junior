function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#inicio" className="logo" aria-label="Alécio Júnior, início">
          AJ<span>.</span>
        </a>

        <nav aria-label="Navegação principal">
          <a href="#inicio">Início</a>
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#habilidades">Habilidades</a>
          <a className="nav-contact" href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
