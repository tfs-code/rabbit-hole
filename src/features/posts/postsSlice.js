import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPosts } from "../../api/reddit";

export const loadPosts = createAsyncThunk(
    "posts/loadPosts",
    async (subreddit = "popular") => {
        const posts = await fetchPosts(subreddit);
        return posts;
    },
);

const postsSlice = createSlice({
    name: "posts",
    initialState: {
        posts: [],
        status: "idle", // idle | loading | succeeded | failed
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadPosts.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(loadPosts.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.posts = action.payload;
                console.log("Posts loaded:", action.payload);
            })
            .addCase(loadPosts.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            });
    },
});

export default postsSlice.reducer;
