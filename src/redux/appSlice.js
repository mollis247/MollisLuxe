import { createSlice } from "@reduxjs/toolkit";

// Load guest cart from localStorage
const loadGuestCart = () => {
  try {
    const savedCart = localStorage.getItem("guestCart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error("Error loading guest cart:", error);
    return [];
  }
};

// Save guest cart to localStorage
const saveGuestCart = (cart) => {
  try {
    localStorage.setItem("guestCart", JSON.stringify(cart));
  } catch (error) {
    console.error("Error saving guest cart:", error);
  }
};

// Load user cart from localStorage (temporary until backend sync)
const loadUserCart = () => {
  try {
    const userData = localStorage.getItem("user");
    if (!userData) return [];
    
    const user = JSON.parse(userData);
    const userCart = localStorage.getItem(`userCart_${user.id}`);
    return userCart ? JSON.parse(userCart) : [];
  } catch (error) {
    console.error("Error loading user cart:", error);
    return [];
  }
};

// Save user cart to localStorage (temporary until backend sync)
const saveUserCart = (userId, cart) => {
  try {
    localStorage.setItem(`userCart_${userId}`, JSON.stringify(cart));
  } catch (error) {
    console.error("Error saving user cart:", error);
  }
};

// Get current user ID from localStorage
const getCurrentUserId = () => {
  try {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData).id : null;
  } catch (error) {
    console.error("Error getting current user ID:", error);
    return null;
  }
};

// Get current cart based on login status
const getInitialCart = () => {
  const userId = getCurrentUserId();
  if (userId) {
    return loadUserCart(); // Logged in user
  } else {
    return loadGuestCart(); // Guest
  }
};

export const appSlice = createSlice({
  name: "appSlice",
  initialState: {
    fullname: "Guest",
    token: "",
    cart: getInitialCart(), // Changed from 'todo' to 'cart'
    userId: getCurrentUserId(),
    isLoading: false,
  },

  reducers: {
    updateName: (state, action) => {
      state.fullname = action.payload;
    },

    setToken: (state, action) => {
      state.token = action.payload;
    },

    setUserId: (state, action) => {
      state.userId = action.payload;
    },

    // Add to cart (handles both guest and user)
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      
      // Check if product already in cart
      const existingItemIndex = state.cart.findIndex(
        item => item._id === product._id
      );

      if (existingItemIndex >= 0) {
        // Update quantity
        state.cart[existingItemIndex].qty += quantity;
      } else {
        // Add new item
        state.cart.push({
          ...product,
          qty: quantity,
          addedAt: new Date().toISOString()
        });
      }

      // Save based on user status
      if (state.userId) {
        saveUserCart(state.userId, state.cart);
      } else {
        saveGuestCart(state.cart);
      }
    },

    // Remove from cart
    removeFromCart: (state, action) => {
      const productId = action.payload;
      state.cart = state.cart.filter(item => item._id !== productId);

      // Save based on user status
      if (state.userId) {
        saveUserCart(state.userId, state.cart);
      } else {
        saveGuestCart(state.cart);
      }
    },

    // Update cart item quantity
    updateCartQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const itemIndex = state.cart.findIndex(item => item._id === productId);
      
      if (itemIndex >= 0) {
        if (quantity <= 0) {
          // Remove if quantity is 0 or less
          state.cart.splice(itemIndex, 1);
        } else {
          state.cart[itemIndex].qty = quantity;
        }

        // Save based on user status
        if (state.userId) {
          saveUserCart(state.userId, state.cart);
        } else {
          saveGuestCart(state.cart);
        }
      }
    },

    // Clear entire cart
    clearCart: (state) => {
      state.cart = [];
      
      if (state.userId) {
        localStorage.removeItem(`userCart_${state.userId}`);
      } else {
        localStorage.removeItem("guestCart");
      }
    },

    // Merge guest cart with user cart on login
    mergeCarts: (state, action) => {
      const userId = action.payload;
      const guestCart = loadGuestCart();
      const userCart = loadUserCart();

      // Create merged cart (combine quantities for same products)
      const mergedCart = [...userCart];
      
      guestCart.forEach(guestItem => {
        const existingIndex = mergedCart.findIndex(
          userItem => userItem._id === guestItem._id
        );
        
        if (existingIndex >= 0) {
          // Add quantities
          mergedCart[existingIndex].qty += guestItem.qty;
        } else {
          // Add new item
          mergedCart.push(guestItem);
        }
      });

      // Update state
      state.cart = mergedCart;
      state.userId = userId;
      
      // Save merged cart for user
      saveUserCart(userId, mergedCart);
      
      // Clear guest cart
      localStorage.removeItem("guestCart");
    },

    // Logout - switch to guest cart
    logoutCart: (state) => {
      // Save current cart as guest cart before clearing
      saveGuestCart(state.cart);
      state.userId = null;
      state.token = "";
      state.fullname = "Guest";
    },

    // Sync cart from backend (when backend API is ready)
    syncCartFromBackend: (state, action) => {
      state.cart = action.payload;
      
      if (state.userId) {
        saveUserCart(state.userId, action.payload);
      }
    },

    // For backward compatibility (rename todo to cart)
    storeTodo: (state, action) => {
      // Convert old format to new format
      state.cart.push({
        ...action.payload,
        qty: action.payload.qty || 1,
        addedAt: new Date().toISOString()
      });

      if (state.userId) {
        saveUserCart(state.userId, state.cart);
      } else {
        saveGuestCart(state.cart);
      }
    },

    // For backward compatibility
    deleteTodo: (state, action) => {
      state.cart = state.cart.filter(item => item._id !== action.payload._id);
      
      if (state.userId) {
        saveUserCart(state.userId, state.cart);
      } else {
        saveGuestCart(state.cart);
      }
    },

    setIsLoading: (state, action) => {
      state.isLoading = action.payload;
    }
  }
});

// Selectors
export const selectCartTotal = (state) => {
  return state.app.cart.reduce(
    (total, item) => total + (item.productPrice * item.qty),
    0
  );
};

export const selectCartItemCount = (state) => {
  return state.app.cart.reduce((count, item) => count + item.qty, 0);
};

export const selectCartItems = (state) => state.app.cart;

export default appSlice.reducer;

export const {
  updateName,
  setToken,
  setUserId,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
  mergeCarts,
  logoutCart,
  syncCartFromBackend,
  storeTodo, // For backward compatibility
  deleteTodo, // For backward compatibility
  setIsLoading
} = appSlice.actions;