import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { adicionar, setOpen } from '../../store/reducers/carrinho'
import { useGetRestaurantesQuery, Prato } from '../../services/api'

import HeaderPerfil from '../../components/HeaderPerfil'
import Banner from '../../components/Banner'
import * as S from './styles'

const Perfil = () => {
  const { id } = useParams<{ id: string }>()
  const { data: restaurantes, isLoading } = useGetRestaurantesQuery()

  const restaurante = restaurantes?.find((r) => String(r.id) === String(id))

  const [modalIsOpen, setModalIsOpen] = useState(false)
  const [productModal, setProductModal] = useState<Prato | null>(null)
  const dispatch = useDispatch()

  const addToCart = (product: Prato) => {
    dispatch(adicionar(product))
    dispatch(setOpen(true))
    setModalIsOpen(false)
  }

  const getDescricao = (text: string) => {
    if (text.length > 160) {
      return text.slice(0, 157) + '...'
    }
    return text
  }

  if (isLoading) {
    return (
      <>
        <HeaderPerfil />
        <div
          className="container"
          style={{ padding: '80px 0', textAlign: 'center' }}
        >
          <h3>Carregando restaurante...</h3>
        </div>
      </>
    )
  }

  if (!restaurante) {
    return (
      <>
        <HeaderPerfil />
        <div
          className="container"
          style={{ padding: '80px 0', textAlign: 'center' }}
        >
          <h3>Restaurante não encontrado</h3>
        </div>
      </>
    )
  }

  return (
    <>
      <HeaderPerfil />
      <Banner
        capa={restaurante.capa}
        tipo={restaurante.tipo}
        titulo={restaurante.titulo}
      />

      <div className="container">
        <S.List>
          {restaurante.cardapio?.map((prato: Prato) => (
            <li key={prato.id}>
              <S.Card>
                <img src={prato.foto} alt={prato.nome} />
                <h3>{prato.nome}</h3>
                <p>{getDescricao(prato.descricao)}</p>
                <button
                  type="button"
                  onClick={() => {
                    setProductModal(prato)
                    setModalIsOpen(true)
                  }}
                >
                  Mais detalhes
                </button>
              </S.Card>
            </li>
          ))}
        </S.List>
      </div>

      {modalIsOpen && productModal && (
        <S.Modal>
          <div className="overlay" onClick={() => setModalIsOpen(false)}></div>
          <S.ModalContent>
            <span
              className="close-button"
              onClick={() => setModalIsOpen(false)}
            >
              ✕
            </span>
            <img src={productModal.foto} alt={productModal.nome} />
            <div>
              <h4>{productModal.nome}</h4>
              <p>{productModal.descricao}</p>
              <p style={{ marginBottom: '16px' }}>
                <b>Serve:</b> {productModal.porcao}
              </p>
              <button type="button" onClick={() => addToCart(productModal)}>
                Adicionar ao carrinho - R${' '}
                {productModal.preco.toFixed(2).replace('.', ',')}
              </button>
            </div>
          </S.ModalContent>
        </S.Modal>
      )}
    </>
  )
}

export default Perfil
