import { createSlice, createSelector } from '@reduxjs/toolkit'


const cartSlice = createSlice({
name: 'cart',
initialState: {
items: [], // { id, title, price, thumbnail, quantity }
},
reducers: {
addToCart: (state, action) => {
const p = action.payload
const existing = state.items.find(i => i.id === p.id)
if (existing) {
existing.quantity += 1
} else {
state.items.push({ id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail, quantity: 1 })
}
},
removeFromCart: (state, action) => {
const id = action.payload
state.items = state.items.filter(i => i.id !== id)
},
setQuantity: (state, action) => {
const { id, quantity } = action.payload
const item = state.items.find(i => i.id === id)
if (item) item.quantity = Math.max(1, quantity)
},
clearCart: (state) => { state.items = [] },
},
})


export const { addToCart, removeFromCart, setQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer


// Selectors
export const selectCartItems = state => state.cart.items
export const selectCartCount = createSelector([selectCartItems], items => items.reduce((a, b) => a + b.quantity, 0))
export const selectCartTotal = createSelector([selectCartItems], items => items.reduce((a, b) => a + b.price * b.quantity, 0))