import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  category: "all",
  sortBy: "default",
  page: 1,
};


const filtersSlice = createSlice({
  name: "filters",
  initialState,

  reducers: {
 
    setSearch: (state, action) => {
      state.search = action.payload;
      state.page = 1; 
    },

    
    setCategory: (state, action) => {
      state.category = action.payload;
      state.page = 1; 
    },

  
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },

  
    setPage: (state, action) => {
      state.page = action.payload;
    },


    setFiltersFromUrl: (state, action) => {
      const { search, category, sortBy, page } = action.payload;

      if (search !== undefined) state.search = search;
      if (category !== undefined) state.category = category;
      if (sortBy !== undefined) state.sortBy = sortBy;
      if (page !== undefined) state.page = Number(page);
    },
  },
});


export const {
  setSearch,
  setCategory,
  setSortBy,
  setPage,
  setFiltersFromUrl,
} = filtersSlice.actions;

export default filtersSlice.reducer;