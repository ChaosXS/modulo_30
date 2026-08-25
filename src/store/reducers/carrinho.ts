import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface MenuItem {
  id: number
  nome?: string
  foto?: string
  preco: number
  descricao?: string
  porcao?: string
}

interface CarrinhoState {
  itens: MenuItem[]
  items: MenuItem[]
  isOpen: boolean
}

const initialState: CarrinhoState = {
  itens: [],
  items: [],
  isOpen: false
}

const addItemLogic = (state: CarrinhoState, newItem: MenuItem) => {
  const item = state.itens.find((i) => i.id === newItem.id)
  if (!item) {
    state.itens.push(newItem)
    state.items.push(newItem)
  } else {
    alert('O item já está no carrinho')
  }
}

const removeItemLogic = (state: CarrinhoState, id: number) => {
  state.itens = state.itens.filter((item) => item.id !== id)
  state.items = state.items.filter((item) => item.id !== id)
}

const clearCartLogic = (state: CarrinhoState) => {
  state.itens = []
  state.items = []
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<MenuItem>) => {
      addItemLogic(state, action.payload)
    },
    remover: (state, action: PayloadAction<number>) => {
      removeItemLogic(state, action.payload)
    },
    limpar: (state) => clearCartLogic(state),
    setOpen: (state, action: PayloadAction<boolean>) => {
      state.isOpen = action.payload
    },
    add: (state, action: PayloadAction<MenuItem>) => {
      addItemLogic(state, action.payload)
    },
    remove: (state, action: PayloadAction<number>) => {
      removeItemLogic(state, action.payload)
    },
    clear: (state) => clearCartLogic(state),
    open: (state) => {
      state.isOpen = true
    },
    close: (state) => {
      state.isOpen = false
    }
  }
})

export const {
  adicionar,
  remover,
  limpar,
  setOpen,
  add,
  remove,
  clear,
  open,
  close
} = carrinhoSlice.actions

export default carrinhoSlice.reducer
