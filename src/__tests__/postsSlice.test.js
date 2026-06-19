import postsReducer from "../features/posts/postsSlice";

describe("postsSlice", () => {
    const initialState = {
        posts: [],
        status: "idle",
        error: null,
    };

    it("returns the initial state", () => {
        expect(postsReducer(undefined, { type: "@@INIT" })).toEqual(
            initialState,
        );
    });

    it("sets status to loading when loadPosts is pending", () => {
        const action = { type: "posts/loadPosts/pending" };
        const state = postsReducer(initialState, action);
        expect(state.status).toBe("loading");
    });

    it("sets posts and status to succeeded when loadPosts is fulfilled", () => {
        const mockPosts = [{ id: "1", title: "Test" }];
        const action = {
            type: "posts/loadPosts/fulfilled",
            payload: mockPosts,
        };
        const state = postsReducer(initialState, action);
        expect(state.status).toBe("succeeded");
        expect(state.posts).toEqual(mockPosts);
    });

    it("sets status to failed when loadPosts is rejected", () => {
        const action = {
            type: "posts/loadPosts/rejected",
            error: { message: "Network error" },
        };
        const state = postsReducer(initialState, action);
        expect(state.status).toBe("failed");
        expect(state.error).toBe("Network error");
    });
});
