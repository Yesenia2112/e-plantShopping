import { createSlice } from "@reduxjs/toolkit";

export const CartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [], // Carrito inicial vacío
  },
  reducers: {
    // Agregar producto al carrito
    addItem: (state, action) => {
      const { name, image, cost } = action.payload; // Extrae datos del producto
      const existingItem = state.items.find((item) => item.name === name);

      if (existingItem) {
        // Si ya existe, aumenta la cantidad
        existingItem.quantity++;
      } else {
        // Si no existe, lo agrega con cantidad 1
        state.items.push({ name, image, cost, quantity: 1 });
      }
    },

    // Eliminar producto del carrito
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload);
    },

    // Actualizar cantidad de un producto
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const itemToUpdate = state.items.find((item) => item.name === name);

      if (itemToUpdate) {
        itemToUpdate.quantity = quantity;
      }
    },
  },
});

// Exporta las acciones para usarlas en ProductList.jsx y CartItem.jsx
export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// Exporta el reducer para usarlo en store.js
export default CartSlice.reducer;
