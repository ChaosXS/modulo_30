import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../store'
import { setOpen, remover, limpar } from '../../store/reducers/carrinho'
import { usePurchaseMutation } from '../../services/api'
import * as S from './styles'

const Cart = () => {
  const dispatch = useDispatch()
  const { isOpen, itens } = useSelector((state: RootState) => state.carrinho)
  const [purchase, { isLoading, data }] = usePurchaseMutation()

  const [step, setStep] = useState<
    'cart' | 'delivery' | 'payment' | 'confirmation'
  >('cart')

  const [receiver, setReceiver] = useState('')
  const [description, setDescription] = useState('')
  const [city, setCity] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [number, setNumber] = useState('')
  const [complement, setComplement] = useState('')

  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardCode, setCardCode] = useState('')
  const [expiresMonth, setExpiresMonth] = useState('')
  const [expiresYear, setExpiresYear] = useState('')

  const [errorMessage, setErrorMessage] = useState('')

  if (!isOpen) return null

  const closeCart = () => {
    dispatch(setOpen(false))
  }

  const getTotalPrice = () => {
    return itens.reduce((acc, current) => acc + current.preco, 0)
  }

  const handleGoToDelivery = () => {
    if (itens.length === 0) {
      setErrorMessage('Seu carrinho está vazio.')
      return
    }
    setErrorMessage('')
    setStep('delivery')
  }

  const handleGoToPayment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!receiver || !description || !city || !zipCode || !number) {
      setErrorMessage(
        'Por favor, preencha todos os campos obrigatórios da entrega.'
      )
      return
    }

    if (zipCode.length !== 8) {
      setErrorMessage('O CEP deve conter exatamente 8 dígitos.')
      return
    }

    const apenasNumeros = /^\d+$/
    if (apenasNumeros.test(receiver)) {
      setErrorMessage(
        'O campo "Quem vai receber" não pode conter apenas números.'
      )
      return
    }

    if (apenasNumeros.test(description)) {
      setErrorMessage(
        'O campo "Endereço" deve conter o nome da rua/bairro e não apenas números.'
      )
      return
    }

    if (apenasNumeros.test(city)) {
      setErrorMessage('O campo "Cidade" não pode conter apenas números.')
      return
    }

    setErrorMessage('')
    setStep('payment')
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !cardName ||
      !cardNumber ||
      !cardCode ||
      !expiresMonth ||
      !expiresYear
    ) {
      setErrorMessage('Por favor, preencha todos os campos do cartão.')
      return
    }

    const apenasNumeros = /^\d+$/
    if (apenasNumeros.test(cardName)) {
      setErrorMessage(
        'O campo "Nome no cartão" não pode conter apenas números.'
      )
      return
    }

    if (cardNumber.length < 13 || cardNumber.length > 19) {
      setErrorMessage(
        'O número do cartão é inválido (deve ter entre 13 e 19 dígitos).'
      )
      return
    }

    if (cardCode.length < 3 || cardCode.length > 4) {
      setErrorMessage('O CVV deve conter 3 ou 4 dígitos.')
      return
    }

    const mes = Number(expiresMonth)
    if (mes < 1 || mes > 12) {
      setErrorMessage('Mês de vencimento inválido (digite de 1 a 12).')
      return
    }

    const ano = Number(expiresYear)
    if (ano < 2026) {
      setErrorMessage('Ano de vencimento inválido ou cartão expirado.')
      return
    }

    setErrorMessage('')

    try {
      const res = await purchase({
        products: itens.map((item) => ({ id: item.id, price: item.preco })),
        delivery: {
          receiver,
          address: {
            description,
            city,
            zipCode,
            number: Number(number),
            complement
          }
        },
        payment: {
          card: {
            name: cardName,
            number: cardNumber,
            code: Number(cardCode),
            expires: {
              month: Number(expiresMonth),
              year: Number(expiresYear)
            }
          }
        }
      }).unwrap()

      if (res.orderId) {
        dispatch(limpar())
        setStep('confirmation')
      }
    } catch {
      setErrorMessage(
        'Ocorreu um erro ao processar seu pedido. Tente novamente.'
      )
    }
  }

  const handleFinish = () => {
    setStep('cart')
    dispatch(setOpen(false))
  }

  return (
    <>
      <S.Overlay onClick={closeCart} />
      <S.CartContainer>
        {step === 'cart' && (
          <>
            {itens.length > 0 ? (
              <>
                <S.CartList>
                  {itens.map((item) => (
                    <S.CartItem key={item.id}>
                      <img src={item.foto} alt={item.nome} />
                      <div>
                        <h3>{item.nome}</h3>
                        <span>
                          R$ {item.preco.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => dispatch(remover(item.id))}
                        title="Remover item"
                      >
                        🗑️
                      </button>
                    </S.CartItem>
                  ))}
                </S.CartList>
                <S.TotalPrice>
                  <span>Valor total</span>
                  <span>R$ {getTotalPrice().toFixed(2).replace('.', ',')}</span>
                </S.TotalPrice>
                {errorMessage && <S.Message>{errorMessage}</S.Message>}
                <S.Button type="button" onClick={handleGoToDelivery}>
                  Continuar com a entrega
                </S.Button>
              </>
            ) : (
              <>
                <S.Message>O carrinho está vazio.</S.Message>
                <S.Button type="button" onClick={closeCart}>
                  Voltar para os restaurantes
                </S.Button>
              </>
            )}
          </>
        )}

        {step === 'delivery' && (
          <S.FormContainer onSubmit={handleGoToPayment}>
            <S.Title>Entrega</S.Title>
            <S.InputGroup>
              <label htmlFor="receiver">Quem vai receber</label>
              <input
                id="receiver"
                type="text"
                value={receiver}
                onChange={(e) => setReceiver(e.target.value)}
                required
              />
            </S.InputGroup>
            <S.InputGroup>
              <label htmlFor="description">Endereço</label>
              <input
                id="description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </S.InputGroup>
            <S.InputGroup>
              <label htmlFor="city">Cidade</label>
              <input
                id="city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </S.InputGroup>
            <S.Row>
              <S.InputGroup>
                <label htmlFor="zipCode">CEP</label>
                <input
                  id="zipCode"
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  required
                />
              </S.InputGroup>
              <S.InputGroup>
                <label htmlFor="number">Número</label>
                <input
                  id="number"
                  type="number"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  required
                />
              </S.InputGroup>
            </S.Row>
            <S.InputGroup>
              <label htmlFor="complement">Complemento (opcional)</label>
              <input
                id="complement"
                type="text"
                value={complement}
                onChange={(e) => setComplement(e.target.value)}
              />
            </S.InputGroup>
            {errorMessage && <S.Message>{errorMessage}</S.Message>}
            <div className="margin-top">
              <S.Button type="submit">Continuar com o pagamento</S.Button>
              <S.Button type="button" onClick={() => setStep('cart')}>
                Voltar para o carrinho
              </S.Button>
            </div>
          </S.FormContainer>
        )}

        {step === 'payment' && (
          <S.FormContainer onSubmit={handleCheckout}>
            <S.Title>
              Pagamento - Valor a pagar R${' '}
              {getTotalPrice().toFixed(2).replace('.', ',')}
            </S.Title>
            <S.InputGroup>
              <label htmlFor="cardName">Nome no cartão</label>
              <input
                id="cardName"
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                required
              />
            </S.InputGroup>
            <S.Row>
              <S.InputGroup maxWidth="228px">
                <label htmlFor="cardNumber">Número do cartão</label>
                <input
                  id="cardNumber"
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  required
                />
              </S.InputGroup>
              <S.InputGroup maxWidth="87px">
                <label htmlFor="cardCode">CVV</label>
                <input
                  id="cardCode"
                  type="text"
                  value={cardCode}
                  onChange={(e) => setCardCode(e.target.value)}
                  required
                />
              </S.InputGroup>
            </S.Row>
            <S.Row>
              <S.InputGroup>
                <label htmlFor="expiresMonth">Mês de vencimento</label>
                <input
                  id="expiresMonth"
                  type="number"
                  value={expiresMonth}
                  onChange={(e) => setExpiresMonth(e.target.value)}
                  required
                />
              </S.InputGroup>
              <S.InputGroup>
                <label htmlFor="expiresYear">Ano de vencimento</label>
                <input
                  id="expiresYear"
                  type="number"
                  value={expiresYear}
                  onChange={(e) => setExpiresYear(e.target.value)}
                  required
                />
              </S.InputGroup>
            </S.Row>
            {errorMessage && <S.Message>{errorMessage}</S.Message>}
            <div className="margin-top">
              <S.Button type="submit" disabled={isLoading}>
                {isLoading ? 'Finalizando...' : 'Finalizar pagamento'}
              </S.Button>
              <S.Button type="button" onClick={() => setStep('delivery')}>
                Voltar para a edição de endereço
              </S.Button>
            </div>
          </S.FormContainer>
        )}

        {step === 'confirmation' && (
          <>
            <S.Title>Pedido realizado - {data?.orderId}</S.Title>
            <S.Message>
              Estamos felizes em informar que seu pedido já está em processo de
              preparação e, em breve, será entregue no endereço fornecido.
            </S.Message>
            <S.Message>
              Gostaríamos de ressaltar que nossa equipe está empenhada em
              garantir uma experiência agradável. Esperamos que desfrute da sua
              refeição!
            </S.Message>
            <S.Button type="button" onClick={handleFinish}>
              Concluir
            </S.Button>
          </>
        )}
      </S.CartContainer>
    </>
  )
}

export default Cart
