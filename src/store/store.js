import { configureStore } from '@reduxjs/toolkit'
import contactsReducer from './slices/contactsSlice'
import productsReducer from './slices/productsSlice'

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    products: productsReducer,
  },
})

export default store
