import html from '../assets/tecnologias/html5-original.svg'
import css from '../assets/tecnologias/css3-original.svg'
import javascript from '../assets/tecnologias/javascript-original.svg'
import react from '../assets/tecnologias/react-original.svg'
import python from '../assets/tecnologias/python-original.svg'
import git from '../assets/tecnologias/git-original.svg'
import figma from '../assets/tecnologias/figma-original.svg'

const habilidades = [
  { nome: 'HTML', icon: html },
  { nome: 'CSS', icon: css },
  { nome: 'JavaScript', icon: javascript },
  { nome: 'React', icon: react },
  { nome: 'Python', icon: python },
  { nome: 'Git e GitHub', icon: git },
  { nome: 'Figma', icon: figma },
  { nome: 'Power BI', glyph: 'power-bi' },
  { nome: 'UX/UI Design', glyph: 'ux-ui' },
]

function Habilidades() {
  return (
    <section id="habilidades">
      <div className="habilidades-content">
        <p className="section-subtitle">Conhecimentos</p>

        <h2>Tecnologias e ferramentas</h2>

        <p className="habilidades-description">
          Ferramentas e tecnologias que venho estudando e utilizando
          em meus projetos acadêmicos.
        </p>

        <ul className="habilidades-grid">
          {habilidades.map(({ nome, icon, glyph }) => (
            <li className="habilidade-card" key={nome}>
              {icon ? (
                <img src={icon} alt="" width="24" height="24" />
              ) : (
                <span className={`skill-glyph ${glyph}`} aria-hidden="true" />
              )}
              {nome}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Habilidades
