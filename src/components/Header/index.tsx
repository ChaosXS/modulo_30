import { Link } from 'react-router-dom'
import * as S from './styles'

const logo =
  'https://raw.githubusercontent.com/JoaoVictorAngelo/eFood/0dfa9540e9102b20569206ffe15860a6912a6b81/src/assets/images/logo.svg'

const Header = () => (
  <S.HeaderBar>
    <Link to="/">
      <img src={logo} alt="efood" />
    </Link>
    <S.Titulo>
      Viva experiências gastronômicas <br />
      no conforto da sua casa
    </S.Titulo>
  </S.HeaderBar>
)

export default Header
