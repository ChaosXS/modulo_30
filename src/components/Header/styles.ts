import styled from 'styled-components'

export const HeaderBar = styled.header`
  background-image: url('https://raw.githubusercontent.com/JoaoVictorAngelo/eFood/0dfa9540e9102b20569206ffe15860a6912a6b81/src/assets/images/HeroHeader.svg');
  background-size: cover;
  background-repeat: no-repeat;
  padding: 40px 0 80px;
  display: flex;
  flex-direction: column;
  align-items: center;

  img {
    margin-bottom: 138px;
  }
`

export const Titulo = styled.h1`
  font-size: 36px;
  font-weight: 900;
  color: #e66767;
  text-align: center;
  max-width: 539px;
  width: 100%;
  line-height: 42px;
`
