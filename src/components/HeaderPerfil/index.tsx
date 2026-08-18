import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store'
import { setOpen } from '../../store/reducers/carrinho'

import * as S from './styles'

const logo =
  'https://raw.githubusercontent.com/JoaoVictorAngelo/eFood/0dfa9540e9102b20569206ffe15860a6912a6b81/src/assets/images/logo.svg'

const HeaderPerfil = () => {
  const dispatch = useDispatch()
  const { itens } = useSelector((state: RootState) => state.carrinho)

  const openCart = () => {
    dispatch(setOpen(true))
  }

  return (
    <S.HeaderBar>
      <div className="container">
        <S.LinkRestaurantes to="/">Restaurantes</S.LinkRestaurantes>
        <Link to="/">
          <img src={logo} alt="efood" />
        </Link>
        <S.CartButton onClick={openCart}>
          {itens.length} produto(s) no carrinho
        </S.CartButton>
      </div>
    </S.HeaderBar>
  )
}

export default HeaderPerfil
