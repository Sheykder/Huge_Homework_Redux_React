import { createSlice, createEntityAdapter } from '@reduxjs/toolkit'

const contactsAdapter = createEntityAdapter({
  selectId: (contact) => contact.id,
})

const initialState = contactsAdapter.getInitialState()

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addOne: contactsAdapter.addOne,
    updateOne: contactsAdapter.updateOne,
    removeOne: contactsAdapter.removeOne,
    removeMany: (state, action) => {
      const ids = action.payload
      contactsAdapter.removeMany(state, ids)
    },
  },
})

export const { addOne, updateOne, removeOne, removeMany } = contactsSlice.actions

// Export selectors
export const contactsSelectors = contactsAdapter.getSelectors((state) => state.contacts)

export default contactsSlice.reducer
