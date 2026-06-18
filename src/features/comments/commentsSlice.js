import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPostComments } from "../../api/reddit";

export const loadComments = createAsyncThunk(
    "comments/loadComments",
    async ({ subreddit, postId }) => {
        const comments = await fetchPostComments(subreddit, postId);
        return comments;
    },
);

const commentsSlice = createSlice({
    name: "comments",
    initialState: {
        comments: [],
        status: "idle",
        error: null,
    },
    reducers: {
        clearComments: (state) => {
            state.comments = [];
            state.status = "idle";
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadComments.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(loadComments.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.comments = action.payload;
            })
            .addCase(loadComments.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            });
    },
});

export const { clearComments } = commentsSlice.actions;
export default commentsSlice.reducer;
