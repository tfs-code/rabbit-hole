import searchReducer, {
    setQuery,
    setFilteredPosts,
    clearSearch,
} from "../features/search/searchSlice";

describe("searchSlice", () => {
    const initialState = {
        query: "",
        filteredPosts: [],
        isSearching: false,
    };

    it("returns the initial state", () => {
        expect(searchReducer(undefined, { type: "@@INIT" })).toEqual(
            initialState,
        );
    });

    it("sets query and isSearching when setQuery is called", () => {
        const state = searchReducer(initialState, setQuery("cats"));
        expect(state.query).toBe("cats");
        expect(state.isSearching).toBe(true);
    });

    it("sets isSearching to false when query is empty", () => {
        const state = searchReducer(initialState, setQuery(""));
        expect(state.isSearching).toBe(false);
    });

    it("sets filtered posts", () => {
        const posts = [{ id: "1", title: "Cat post" }];
        const state = searchReducer(initialState, setFilteredPosts(posts));
        expect(state.filteredPosts).toEqual(posts);
    });

    it("clears search state", () => {
        const activeState = {
            query: "cats",
            filteredPosts: [{ id: "1" }],
            isSearching: true,
        };
        const state = searchReducer(activeState, clearSearch());
        expect(state).toEqual(initialState);
    });
});
