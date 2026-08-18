import styled from 'styled-components'

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 100;
`

export const CartContainer = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  height: 100%;
  background-color: #e66767;
  z-index: 101;
  padding: 32px 8px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  @media (max-width: 768px) {
    width: 100%;
  }
`

export const Title = styled.h2`
  font-size: 16px;
  font-weight: bold;
  color: #ffebd9;
  margin-bottom: 16px;
`

type InputGroupProps = {
  maxWidth?: string
}

export const InputGroup = styled.div<InputGroupProps>`
  display: flex;
  flex-direction: column;
  flex: 1;
  max-width: ${(props) => props.maxWidth || '100%'};
  width: 100%;
  margin-bottom: 8px;

  label {
    font-size: 14px;
    font-weight: bold;
    color: #ffebd9;
    margin-bottom: 8px;
  }

  input {
    background-color: #ffebd9;
    border: 1px solid #ffebd9;
    height: 32px;
    padding: 0 8px;
    font-size: 14px;
    font-weight: bold;
    color: #4b4b4b;
    width: 100%;
    outline: none;
  }
`

export const Row = styled.div`
  display: flex;
  column-gap: 24px;
  width: 100%;
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;

  .margin-top {
    margin-top: 24px;
  }
`

export const Button = styled.button`
  background-color: #ffebd9;
  color: #e66767;
  border: none;
  font-size: 14px;
  font-weight: bold;
  padding: 4px;
  width: 100%;
  height: 24px;
  cursor: pointer;
  margin-bottom: 8px;

  &:hover {
    opacity: 0.9;
  }
`

export const CartList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 40px;
`

export const CartItem = styled.li`
  background-color: #ffebd9;
  display: flex;
  padding: 8px;
  position: relative;

  img {
    height: 80px;
    width: 80px;
    object-fit: cover;
    margin-right: 8px;
  }

  h3 {
    color: #e66767;
    font-weight: bold;
    font-size: 18px;
    margin-bottom: 16px;
  }

  span {
    color: #e66767;
    font-size: 14px;
  }

  button {
    background: transparent;
    border: none;
    position: absolute;
    bottom: 8px;
    right: 8px;
    cursor: pointer;
  }
`

export const TotalPrice = styled.div`
  display: flex;
  justify-content: space-between;
  color: #ffebd9;
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 16px;
`

export const Message = styled.p`
  color: #ffebd9;
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 16px;
`
