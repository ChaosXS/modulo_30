import styled from 'styled-components'

export const List = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 32px;
  margin-top: 56px;
  margin-bottom: 120px;
  list-style: none;
  padding: 0;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const Card = styled.div`
  background-color: #e66767;
  color: #ffebd9;
  padding: 8px;
  display: flex;
  flex-direction: column;
  height: 100%;

  img {
    width: 100%;
    height: 167px;
    object-fit: cover;
  }

  h3 {
    font-size: 16px;
    font-weight: 900;
    margin-top: 8px;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 8px;
    flex-grow: 1;
  }

  button {
    background-color: #ffebd9;
    color: #e66767;
    border: none;
    width: 100%;
    padding: 4px 0;
    font-weight: bold;
    font-size: 14px;
    cursor: pointer;
  }
`

export const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;

  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
  }
`

export const ModalContent = styled.div`
  background-color: #e66767;
  color: #ffffff;
  padding: 32px;
  position: relative;
  z-index: 101;
  display: flex;
  gap: 24px;
  max-width: 1024px;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
  }

  > img {
    width: 280px;
    height: 280px;
    object-fit: cover;
  }

  div {
    display: flex;
    flex-direction: column;

    h4 {
      font-size: 18px;
      font-weight: 900;
      margin-bottom: 16px;
    }

    p {
      font-size: 14px;
      line-height: 22px;
      margin-bottom: 16px;
    }

    button {
      background-color: #ffebd9;
      color: #e66767;
      border: none;
      padding: 4px 8px;
      font-weight: bold;
      font-size: 14px;
      cursor: pointer;
      align-self: flex-start;
      margin-top: auto;
    }
  }

  .close-button {
    position: absolute;
    top: 8px;
    right: 8px;
    cursor: pointer;
    font-size: 16px;
    color: #fff;
    font-weight: bold;
  }
`
