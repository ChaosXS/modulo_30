import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Prato } from '../../services/api'

type CarrinhoState = {
  itens: Prato[]
  isOpen: boolean
}

const initialState: CarrinhoState = {
  itens: [],
  isOpen: false
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<Prato>) => {
      state.itens.push(action.payload)
    },
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((item) => item.id !== action.payload)
    },
    setOpen: (state, action: PayloadAction<boolean>) => {
      state.isOpen = action.payload
    },
    limpar: (state) => {
      state.itens = []
    }
  }
})

export const { adicionar, remover, setOpen, limpar } = carrinhoSlice.actions
export default carrinhoSlice.reducer
