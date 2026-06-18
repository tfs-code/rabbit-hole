import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",
    initialState: {
        query: "",
        filteredPosts: [],
        isSearching: false,
    },
    reducers: {
        setQuery: (state, action) => {
            state.query = action.payload;
            state.isSearching = action.payload.length > 0;
        },
        setFilteredPosts: (state, action) => {
            state.filteredPosts = action.payload;
        },
        clearSearch: (state) => {
            state.query = "";
            state.filteredPosts = [];
            state.isSearching = false;
        },
    },
});

export const { setQuery, setFilteredPosts, clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
