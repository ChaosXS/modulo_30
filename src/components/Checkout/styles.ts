import styled from 'styled-components'

export const CartContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: none;
  justify-content: flex-end;
  z-index: 1;

  &.is-open {
    display: flex;
  }
`

export const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #000;
  opacity: 0.8;
`

export const Sidebar = styled.aside`
  background-color: #e66767;
  z-index: 1;
  padding: 32px 16px;
  max-width: 360px;
  width: 100%;

  h2 {
    color: #ffebd9;
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 16px;
  }

  label {
    color: #ffebd9;
    font-size: 14px;
    font-weight: bold;
    display: block;
    margin-bottom: 8px;
    margin-top: 8px;
  }

  input {
    background-color: #ffebd9;
    border: 2px solid #ffebd9;
    height: 32px;
    padding: 0 8px;
    width: 100%;
    font-weight: bold;

    /* Estilização quando houver erro */
    &.erro {
      border-color: red;
      outline: none;
    }
  }

  .error-text {
    color: #fff;
    background-color: red;
    font-size: 12px;
    display: block;
    padding: 2px 4px;
    margin-top: 2px;
  }

  .button-checkout {
    background-color: #ffebd9;
    color: #e66767;
    border: none;
    width: 100%;
    height: 24px;
    font-weight: bold;
    font-size: 14px;
    margin-top: 8px;
    cursor: pointer;
  }
`

export const ConfirmationContainer = styled.div`
  p {
    color: #ffebd9;
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 16px;
  }
`
