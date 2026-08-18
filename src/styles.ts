import { createGlobalStyle } from 'styled-components'

export const GlobalCss = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700;900&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Roboto', sans-serif;
    list-style: none;
    text-decoration: none;
  }

  body {
    background-color: #fff8f2;
    color: #e66767;
  }

  .container {
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;

    @media (max-width: 1024px) {
      max-width: 90%;
    }
  }

  ul, ol, li {
    list-style: none !important;
    padding: 0;
    margin: 0;
  }
`
