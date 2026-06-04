import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { productApi } from "../../services/productApi";


export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const [products, categories] = await Promise.all([
        productApi.getAll(),
        productApi.getCategories(),
      ]);

      return { products, categories };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const product = await productApi.getById(id);
      return product;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


const initialState = {
  items: [],
  categories: [],
  selectedProduct: null,

  status: "idle", // Product list status
  detailStatus: "idle", // Product detail status

  error: null,
};


const productsSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.detailStatus = "idle";
    },
  },

  extraReducers: (builder) => {
    builder

    
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.products;
        state.categories = action.payload.categories;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      
      .addCase(fetchProductById.pending, (state) => {
        state.detailStatus = "loading";
        state.error = null;
      })

      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.detailStatus = "succeeded";
        state.selectedProduct = action.payload;
      })

      .addCase(fetchProductById.rejected, (state, action) => {
        state.detailStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearSelectedProduct } = productsSlice.actions;
export default productsSlice.reducer;