import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Formik } from 'formik'
import * as Yup from 'yup'

import { RootReducer } from '../../store'
import { close, clear } from '../../store/reducers/carrinho'
import { usePurchaseMutation } from '../../services/api'

import * as S from './styles'

interface MenuItem {
  id: number
  preco: number
}

interface DeliveryValues {
  receiver: string
  description: string
  city: string
  zipCode: string
  number: string
  complement: string
}

interface PaymentValues {
  nameOnCard: string
  cardNumber: string
  code: string
  expiresMonth: string
  expiresYear: string
}

/* =========================
   VALIDAÇÃO DA ENTREGA
   ========================= */

const deliverySchema = Yup.object({
  receiver: Yup.string()
    .trim()
    .required('O campo é obrigatório'),

  description: Yup.string()
    .trim()
    .required('O campo é obrigatório'),

  city: Yup.string()
    .trim()
    .required('O campo é obrigatório'),

  zipCode: Yup.string()
    .required('O CEP é obrigatório')
    .matches(
      /^\d{8}$/,
      'O CEP deve conter exatamente 8 dígitos'
    ),

  number: Yup.string()
    .required('O número é obrigatório')
    .matches(
      /^\d+$/,
      'O número deve conter apenas dígitos'
    ),

  complement: Yup.string()
})

/* =========================
   VALIDAÇÃO DO PAGAMENTO
   ========================= */

const paymentSchema = Yup.object({
  nameOnCard: Yup.string()
    .trim()
    .required('O campo é obrigatório'),

  cardNumber: Yup.string()
    .required('O número do cartão é obrigatório')
    .matches(
      /^\d{16}$/,
      'O cartão deve conter exatamente 16 dígitos'
    ),

  code: Yup.string()
    .required('O CVV é obrigatório')
    .matches(
      /^\d{3}$/,
      'O CVV deve conter exatamente 3 dígitos'
    ),

  expiresMonth: Yup.string()
    .required('O mês é obrigatório')
    .matches(
      /^(0[1-9]|1[0-2])$/,
      'Digite um mês válido entre 01 e 12'
    ),

  expiresYear: Yup.string()
    .required('O ano é obrigatório')
    .matches(
      /^\d{2}$/,
      'Digite o ano com 2 dígitos'
    )
})

const Checkout = () => {
  const [step, setStep] = useState<'delivery' | 'payment'>('delivery')
  const [deliveryData, setDeliveryData] =
    useState<DeliveryValues | null>(null)

  const { isOpen, items } = useSelector(
    (state: RootReducer) => state.carrinho
  )

  const dispatch = useDispatch()

  const [purchase, { isSuccess, data, isLoading }] =
    usePurchaseMutation()

  const closeCheckout = () => {
    dispatch(close())
  }

  const getTotalPrice = () => {
    return items.reduce(
      (accumulator: number, currentItem: MenuItem) => {
        return accumulator + currentItem.preco
      },
      0
    )
  }

  const handleFinishOrder = () => {
    dispatch(clear())
    dispatch(close())

    setStep('delivery')
    setDeliveryData(null)
  }

  return (
    <S.CartContainer className={isOpen ? 'is-open' : ''}>
      <S.Overlay onClick={closeCheckout} />

      <S.Sidebar>
        {isSuccess && data ? (
          <S.ConfirmationContainer>
            <h2>Pedido realizado - #{data.orderId}</h2>

            <p>
              Estamos felizes em informar que seu pedido já está
              em processo de preparação e, em breve, será entregue
              no endereço fornecido.
            </p>

            <p>
              Gostaríamos de ressaltar que nossos entregadores não
              estão autorizados a cobrar taxas adicionais.
            </p>

            <p>
              Lembre-se da importância de higienizar as mãos após
              o recebimento do pedido, garantindo assim sua
              segurança e bem-estar durante a refeição.
            </p>

            <p>
              Esperamos que desfrute de uma excelente experiência
              gastronômica. Bom apetite!
            </p>

            <button
              className="button-checkout"
              type="button"
              onClick={handleFinishOrder}
            >
              Concluir
            </button>
          </S.ConfirmationContainer>
        ) : (
          <>
            {/* =========================
                ETAPA DE ENTREGA
               ========================= */}

            {step === 'delivery' && (
              <Formik<DeliveryValues>
                initialValues={
                  deliveryData || {
                    receiver: '',
                    description: '',
                    city: '',
                    zipCode: '',
                    number: '',
                    complement: ''
                  }
                }
                validationSchema={deliverySchema}
                validateOnChange={true}
                validateOnBlur={true}
                onSubmit={(values) => {
                  /*
                   * SEGURANÇA EXTRA:
                   * Mesmo que alguma validação do Formik/Yup
                   * falhe, não permitimos passar para pagamento
                   * com CEP inválido.
                   */

                  const cleanZipCode =
                    values.zipCode.replace(/\D/g, '')

                  const cleanNumber =
                    values.number.trim()

                  if (!/^\d{8}$/.test(cleanZipCode)) {
                    return
                  }

                  if (!/^\d+$/.test(cleanNumber)) {
                    return
                  }

                  if (
                    !values.receiver.trim() ||
                    !values.description.trim() ||
                    !values.city.trim()
                  ) {
                    return
                  }

                  const validatedData: DeliveryValues = {
                    ...values,
                    zipCode: cleanZipCode,
                    number: cleanNumber
                  }

                  setDeliveryData(validatedData)
                  setStep('payment')
                }}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit
                }) => (
                  <form onSubmit={handleSubmit}>
                    <h2>Entrega</h2>

                    {/* QUEM IRÁ RECEBER */}
                    <div>
                      <label htmlFor="receiver">
                        Quem irá receber
                      </label>

                      <input
                        id="receiver"
                        type="text"
                        name="receiver"
                        value={values.receiver}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={
                          touched.receiver && errors.receiver
                            ? 'erro'
                            : ''
                        }
                      />

                      {touched.receiver && errors.receiver && (
                        <small
                          style={{
                            color: '#fff',
                            backgroundColor: 'red',
                            display: 'block',
                            padding: '2px 4px',
                            marginTop: '2px',
                            fontSize: '12px'
                          }}
                        >
                          {errors.receiver}
                        </small>
                      )}
                    </div>

                    {/* ENDEREÇO */}
                    <div>
                      <label htmlFor="description">
                        Endereço
                      </label>

                      <input
                        id="description"
                        type="text"
                        name="description"
                        value={values.description}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={
                          touched.description &&
                          errors.description
                            ? 'erro'
                            : ''
                        }
                      />

                      {touched.description &&
                        errors.description && (
                          <small
                            style={{
                              color: '#fff',
                              backgroundColor: 'red',
                              display: 'block',
                              padding: '2px 4px',
                              marginTop: '2px',
                              fontSize: '12px'
                            }}
                          >
                            {errors.description}
                          </small>
                        )}
                    </div>

                    {/* CIDADE */}
                    <div>
                      <label htmlFor="city">
                        Cidade
                      </label>

                      <input
                        id="city"
                        type="text"
                        name="city"
                        value={values.city}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={
                          touched.city && errors.city
                            ? 'erro'
                            : ''
                        }
                      />

                      {touched.city && errors.city && (
                        <small
                          style={{
                            color: '#fff',
                            backgroundColor: 'red',
                            display: 'block',
                            padding: '2px 4px',
                            marginTop: '2px',
                            fontSize: '12px'
                          }}
                        >
                          {errors.city}
                        </small>
                      )}
                    </div>

                    {/* CEP E NÚMERO */}
                    <div
                      style={{
                        display: 'flex',
                        gap: '8px'
                      }}
                    >
                      {/* CEP */}
                      <div style={{ flex: 1 }}>
                        <label htmlFor="zipCode">
                          CEP (8 dígitos)
                        </label>

                        <input
                          id="zipCode"
                          type="text"
                          name="zipCode"
                          value={values.zipCode}
                          onChange={(event) => {
                            const value =
                              event.target.value.replace(
                                /\D/g,
                                ''
                              )

                            handleChange({
                              target: {
                                name: 'zipCode',
                                value: value.slice(0, 8)
                              }
                            })
                          }}
                          onBlur={handleBlur}
                          maxLength={8}
                          inputMode="numeric"
                          placeholder="00000000"
                          className={
                            touched.zipCode && errors.zipCode
                              ? 'erro'
                              : ''
                          }
                        />

                        {touched.zipCode &&
                          errors.zipCode && (
                            <small
                              style={{
                                color: '#fff',
                                backgroundColor: 'red',
                                display: 'block',
                                padding: '2px 4px',
                                marginTop: '2px',
                                fontSize: '12px'
                              }}
                            >
                              {errors.zipCode}
                            </small>
                          )}
                      </div>

                      {/* NÚMERO */}
                      <div style={{ flex: 1 }}>
                        <label htmlFor="number">
                          Número
                        </label>

                        <input
                          id="number"
                          type="text"
                          name="number"
                          value={values.number}
                          onChange={(event) => {
                            const value =
                              event.target.value.replace(
                                /\D/g,
                                ''
                              )

                            handleChange({
                              target: {
                                name: 'number',
                                value
                              }
                            })
                          }}
                          onBlur={handleBlur}
                          inputMode="numeric"
                          placeholder="123"
                          className={
                            touched.number && errors.number
                              ? 'erro'
                              : ''
                          }
                        />

                        {touched.number &&
                          errors.number && (
                            <small
                              style={{
                                color: '#fff',
                                backgroundColor: 'red',
                                display: 'block',
                                padding: '2px 4px',
                                marginTop: '2px',
                                fontSize: '12px'
                              }}
                            >
                              {errors.number}
                            </small>
                          )}
                      </div>
                    </div>

                    {/* COMPLEMENTO */}
                    <div>
                      <label htmlFor="complement">
                        Complemento (opcional)
                      </label>

                      <input
                        id="complement"
                        type="text"
                        name="complement"
                        value={values.complement}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </div>

                    <button
                      className="button-checkout"
                      type="submit"
                    >
                      Continuar com o pagamento
                    </button>

                    <button
                      className="button-checkout"
                      type="button"
                      onClick={closeCheckout}
                    >
                      Voltar para o carrinho
                    </button>
                  </form>
                )}
              </Formik>
            )}

            {/* =========================
                ETAPA DE PAGAMENTO
               ========================= */}

            {step === 'payment' && (
              <Formik<PaymentValues>
                initialValues={{
                  nameOnCard: '',
                  cardNumber: '',
                  code: '',
                  expiresMonth: '',
                  expiresYear: ''
                }}
                validationSchema={paymentSchema}
                validateOnChange={true}
                validateOnBlur={true}
                onSubmit={(values) => {
                  if (!deliveryData) {
                    return
                  }

                  purchase({
                    products: items.map(
                      (item: MenuItem) => ({
                        id: item.id,
                        price: item.preco
                      })
                    ),

                    delivery: {
                      receiver:
                        deliveryData.receiver,

                      address: {
                        description:
                          deliveryData.description,

                        city:
                          deliveryData.city,

                        zipCode:
                          deliveryData.zipCode,

                        number:
                          Number(
                            deliveryData.number
                          ),

                        complement:
                          deliveryData.complement
                      }
                    },

                    payment: {
                      card: {
                        name: values.nameOnCard,

                        number:
                          values.cardNumber,

                        code:
                          Number(values.code),

                        expires: {
                          month:
                            Number(
                              values.expiresMonth
                            ),

                          year:
                            Number(
                              values.expiresYear
                            )
                        }
                      }
                    }
                  })
                }}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit
                }) => (
                  <form onSubmit={handleSubmit}>
                    <h2>
                      Pagamento - Valor a pagar R${' '}
                      {getTotalPrice().toFixed(2)}
                    </h2>

                    {/* NOME NO CARTÃO */}
                    <div>
                      <label htmlFor="nameOnCard">
                        Nome no cartão
                      </label>

                      <input
                        id="nameOnCard"
                        type="text"
                        name="nameOnCard"
                        value={values.nameOnCard}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={
                          touched.nameOnCard &&
                          errors.nameOnCard
                            ? 'erro'
                            : ''
                        }
                      />

                      {touched.nameOnCard &&
                        errors.nameOnCard && (
                          <small
                            style={{
                              color: '#fff',
                              backgroundColor: 'red',
                              display: 'block',
                              padding: '2px 4px',
                              marginTop: '2px',
                              fontSize: '12px'
                            }}
                          >
                            {errors.nameOnCard}
                          </small>
                        )}
                    </div>

                    {/* CARTÃO E CVV */}
                    <div
                      style={{
                        display: 'flex',
                        gap: '8px'
                      }}
                    >
                      <div style={{ flex: 'auto' }}>
                        <label htmlFor="cardNumber">
                          Nº do cartão (16 dígitos)
                        </label>

                        <input
                          id="cardNumber"
                          type="text"
                          name="cardNumber"
                          value={values.cardNumber}
                          onChange={(event) => {
                            const value =
                              event.target.value.replace(
                                /\D/g,
                                ''
                              )

                            handleChange({
                              target: {
                                name: 'cardNumber',
                                value: value.slice(
                                  0,
                                  16
                                )
                              }
                            })
                          }}
                          onBlur={handleBlur}
                          maxLength={16}
                          inputMode="numeric"
                          className={
                            touched.cardNumber &&
                            errors.cardNumber
                              ? 'erro'
                              : ''
                          }
                        />

                        {touched.cardNumber &&
                          errors.cardNumber && (
                            <small
                              style={{
                                color: '#fff',
                                backgroundColor: 'red',
                                display: 'block',
                                padding: '2px 4px',
                                marginTop: '2px',
                                fontSize: '12px'
                              }}
                            >
                              {errors.cardNumber}
                            </small>
                          )}
                      </div>

                      <div style={{ width: '100px' }}>
                        <label htmlFor="code">
                          CVV (3 dígitos)
                        </label>

                        <input
                          id="code"
                          type="text"
                          name="code"
                          value={values.code}
                          onChange={(event) => {
                            const value =
                              event.target.value.replace(
                                /\D/g,
                                ''
                              )

                            handleChange({
                              target: {
                                name: 'code',
                                value: value.slice(
                                  0,
                                  3
                                )
                              }
                            })
                          }}
                          onBlur={handleBlur}
                          maxLength={3}
                          inputMode="numeric"
                          className={
                            touched.code && errors.code
                              ? 'erro'
                              : ''
                          }
                        />

                        {touched.code &&
                          errors.code && (
                            <small
                              style={{
                                color: '#fff',
                                backgroundColor: 'red',
                                display: 'block',
                                padding: '2px 4px',
                                marginTop: '2px',
                                fontSize: '12px'
                              }}
                            >
                              {errors.code}
                            </small>
                          )}
                      </div>
                    </div>

                    {/* VALIDADE */}
                    <div
                      style={{
                        display: 'flex',
                        gap: '8px'
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <label htmlFor="expiresMonth">
                          Mês (MM)
                        </label>

                        <input
                          id="expiresMonth"
                          type="text"
                          name="expiresMonth"
                          value={
                            values.expiresMonth
                          }
                          onChange={(event) => {
                            const value =
                              event.target.value.replace(
                                /\D/g,
                                ''
                              )

                            handleChange({
                              target: {
                                name: 'expiresMonth',
                                value: value.slice(
                                  0,
                                  2
                                )
                              }
                            })
                          }}
                          onBlur={handleBlur}
                          maxLength={2}
                          inputMode="numeric"
                          placeholder="MM"
                          className={
                            touched.expiresMonth &&
                            errors.expiresMonth
                              ? 'erro'
                              : ''
                          }
                        />

                        {touched.expiresMonth &&
                          errors.expiresMonth && (
                            <small
                              style={{
                                color: '#fff',
                                backgroundColor: 'red',
                                display: 'block',
                                padding: '2px 4px',
                                marginTop: '2px',
                                fontSize: '12px'
                              }}
                            >
                              {errors.expiresMonth}
                            </small>
                          )}
                      </div>

                      <div style={{ flex: 1 }}>
                        <label htmlFor="expiresYear">
                          Ano (AA)
                        </label>

                        <input
                          id="expiresYear"
                          type="text"
                          name="expiresYear"
                          value={
                            values.expiresYear
                          }
                          onChange={(event) => {
                            const value =
                              event.target.value.replace(
                                /\D/g,
                                ''
                              )

                            handleChange({
                              target: {
                                name: 'expiresYear',
                                value: value.slice(
                                  0,
                                  2
                                )
                              }
                            })
                          }}
                          onBlur={handleBlur}
                          maxLength={2}
                          inputMode="numeric"
                          placeholder="AA"
                          className={
                            touched.expiresYear &&
                            errors.expiresYear
                              ? 'erro'
                              : ''
                          }
                        />

                        {touched.expiresYear &&
                          errors.expiresYear && (
                            <small
                              style={{
                                color: '#fff',
                                backgroundColor: 'red',
                                display: 'block',
                                padding: '2px 4px',
                                marginTop: '2px',
                                fontSize: '12px'
                              }}
                            >
                              {errors.expiresYear}
                            </small>
                          )}
                      </div>
                    </div>

                    {/* FINALIZAR */}
                    <button
                      className="button-checkout"
                      type="submit"
                      disabled={isLoading}
                    >
                      {isLoading
                        ? 'Finalizando...'
                        : 'Finalizar pagamento'}
                    </button>

                    <button
                      className="button-checkout"
                      type="button"
                      onClick={() =>
                        setStep('delivery')
                      }
                    >
                      Voltar para a edição de endereço
                    </button>
                  </form>
                )}
              </Formik>
            )}
          </>
        )}
      </S.Sidebar>
    </S.CartContainer>
  )
}

export default Checkout
