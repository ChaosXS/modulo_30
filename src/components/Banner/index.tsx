import * as S from './styles'

type Props = {
  capa: string
  tipo: string
  titulo: string
}

const Banner = ({ capa, tipo, titulo }: Props) => (
  <S.Imagem style={{ backgroundImage: `url(${capa})` }}>
    <div className="container">
      <S.TituloCategoria>{tipo}</S.TituloCategoria>
      <S.TituloRestaurante>{titulo}</S.TituloRestaurante>
    </div>
  </S.Imagem>
)

export default Banner
