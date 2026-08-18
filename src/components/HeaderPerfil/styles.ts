import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const HeaderBar = styled.header`
  background-image: url('https://raw.githubusercontent.com/JoaoVictorAngelo/eFood/0dfa9540e9102b20569206ffe15860a6912a6b81/src/assets/images/HeroHeader.svg');
  background-size: cover;
  background-repeat: no-repeat;
  padding: 40px 0;

  .container {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
`

export const LinkRestaurantes = styled(Link)`
  color: #e66767;
  font-weight: bold;
  font-size: 18px;
  text-decoration: none;
`

export const CartButton = styled.span`
  color: #e66767;
  font-weight: bold;
  font-size: 18px;
  cursor: pointer;
`
