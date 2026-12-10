import './App.css'

import Header from './components/Header'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Habilidades from './components/Habilidades'
import Projetos from './components/Projetos'
import Contato from './components/Contato'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Projetos />
        <div className="perfil-layout">
          <Sobre />
          <Habilidades />
        </div>
        <Contato />
      </main>

      <Footer />
    </>
  )
}

export default App
