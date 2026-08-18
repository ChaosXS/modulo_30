import * as S from './styles'

type Props = {
  id: number
  onFinish: () => void
}

const CheckoutSucesso = ({ id, onFinish }: Props) => {
  return (
    <S.Container>
      <h2>Pedido realizado - {id}</h2>
      <p>
        Estamos felizes em informar que seu pedido já está em processo de
        preparação e, em breve, será entregue no endereço fornecido.
      </p>
      <p>
        Gostaríamos de ressaltar que nossos entregadores não estão autorizados a
        realizar cobranças extras.
      </p>
      <p>
        Lembre-se da importância de higienizar as mãos após o recebimento do
        pedido, garantindo assim sua segurança e bem-estar durante a refeição.
      </p>
      <p>
        Esperamos que desfrute de uma deliciosa e agradável experiência
        gastronômica. Bom apetite!
      </p>
      <S.Button type="button" onClick={onFinish}>
        Concluir
      </S.Button>
    </S.Container>
  )
}

export default CheckoutSucesso
