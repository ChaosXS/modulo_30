import Header from '../../components/Header'
import Produto from '../../components/Produto'
import { useGetRestaurantesQuery } from '../../services/api'
import * as S from './styles'

const Home = () => {
  const { data: restaurantes, isLoading } = useGetRestaurantesQuery()

  if (isLoading) {
    return (
      <>
        <Header />
        <div
          className="container"
          style={{ padding: '80px 0', textAlign: 'center' }}
        >
          <h3>Carregando restaurantes...</h3>
        </div>
      </>
    )
  }

  return (
    <>
      <Header />
      <div className="container">
        <S.ListContainer>
          {restaurantes && restaurantes.length > 0 ? (
            restaurantes.map((restaurante) => (
              <Produto key={restaurante.id} produto={restaurante} />
            ))
          ) : (
            <h3>Nenhum restaurante encontrado.</h3>
          )}
        </S.ListContainer>
      </div>
    </>
  )
}

export default Home
