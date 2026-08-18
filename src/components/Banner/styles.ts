import styled from 'styled-components'

export const Imagem = styled.div`
  width: 100%;
  height: 280px;
  display: block;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  position: relative;
  color: #ffffff;

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    content: '';
  }

  .container {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;
    padding-top: 25px;
    padding-bottom: 32px;
  }
`

export const TituloCategoria = styled.h3`
  font-size: 32px;
  font-weight: 100;
  opacity: 0.8;
  text-transform: capitalize;
  font-family: 'Roboto', sans-serif;
`

export const TituloRestaurante = styled.h2`
  font-size: 32px;
  font-weight: 900;
  font-family: 'Roboto', sans-serif;
`
