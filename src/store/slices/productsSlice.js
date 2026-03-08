import { createSlice, createEntityAdapter } from '@reduxjs/toolkit'
import { createSelector } from 'reselect'

const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id,
})

// Initial products data
const initialState = productsAdapter.getInitialState({
  categoryFilter: 'all',
  inStockOnly: false,
  sortBy: 'name',
  sortOrder: 'asc',
})

// Add initial products
productsAdapter.setAll(initialState, [
  { id: '1', name: 'Laptop', price: 999, category: 'electronics', inStock: true },
  { id: '2', name: 'Mouse', price: 29, category: 'electronics', inStock: true },
  { id: '3', name: 'Keyboard', price: 79, category: 'electronics', inStock: false },
  { id: '4', name: 'Monitor', price: 299, category: 'electronics', inStock: true },
  { id: '5', name: 'Chair', price: 199, category: 'furniture', inStock: true },
  { id: '6', name: 'Desk', price: 399, category: 'furniture', inStock: false },
  { id: '7', name: 'Lamp', price: 49, category: 'furniture', inStock: true },
  { id: '8', name: 'Book', price: 19, category: 'books', inStock: true },
  { id: '9', name: 'Notebook', price: 9, category: 'books', inStock: true },
  { id: '10', name: 'Pen', price: 2, category: 'books', inStock: true },
  { id: '11', name: 'Coffee Maker', price: 89, category: 'appliances', inStock: true },
  { id: '12', name: 'Blender', price: 69, category: 'appliances', inStock: false },
  { id: '13', name: 'Toaster', price: 39, category: 'appliances', inStock: true },
  { id: '14', name: 'Headphones', price: 129, category: 'electronics', inStock: true },
  { id: '15', name: 'Backpack', price: 59, category: 'accessories', inStock: true },
])

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addOne: productsAdapter.addOne,
    updateOne: productsAdapter.updateOne,
    removeOne: productsAdapter.removeOne,
    setCategoryFilter: (state, action) => {
      state.categoryFilter = action.payload
    },
    setInStockOnly: (state, action) => {
      state.inStockOnly = action.payload
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload
    },
  },
})

export const {
  addOne,
  updateOne,
  removeOne,
  setCategoryFilter,
  setInStockOnly,
  setSortBy,
  setSortOrder,
} = productsSlice.actions

// Base selectors
export const productsSelectors = productsAdapter.getSelectors((state) => state.products)

// Memoized selectors for filters
const selectCategoryFilter = (state) => state.products.categoryFilter
const selectInStockOnly = (state) => state.products.inStockOnly
const selectSortBy = (state) => state.products.sortBy
const selectSortOrder = (state) => state.products.sortOrder

// Memoized selector for filtered products (Task 2.1)
export const selectFilteredProducts = createSelector(
  [productsSelectors.selectAll, selectCategoryFilter, selectInStockOnly],
  (products, categoryFilter, inStockOnly) => {
    return products.filter((product) => {
      const categoryMatch = categoryFilter === 'all' || product.category === categoryFilter
      const stockMatch = !inStockOnly || product.inStock
      return categoryMatch && stockMatch
    })
  }
)

// Memoized selector for sorted products (Task 2.3)
export const selectSortedProducts = createSelector(
  [selectFilteredProducts, selectSortBy, selectSortOrder],
  (products, sortBy, sortOrder) => {
    const sorted = [...products].sort((a, b) => {
      let aVal = a[sortBy]
      let bVal = b[sortBy]

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase()
        bVal = bVal.toLowerCase()
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }

      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal
    })
    return sorted
  }
)

export default productsSlice.reducer
