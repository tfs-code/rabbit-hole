import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadPosts } from "./features/posts/postsSlice";
import {
    setQuery,
    setFilteredPosts,
    clearSearch,
} from "./features/search/searchSlice";
import Header from "./components/Header";
import PostList from "./components/PostList";

const SUBREDDITS = [
    { label: "🔥 Popular", value: "popular" },
    { label: "💻 Programming", value: "programming" },
    { label: "🌐 Web Dev", value: "webdev" },
    { label: "🐈 Cats", value: "cats" },
    { label: "🔬 Science", value: "science" },
    { label: "🎮 Gaming", value: "gaming" },
    { label: "💬 AskReddit", value: "AskReddit" },
];

function App() {
    const dispatch = useDispatch();
    const { posts } = useSelector((state) => state.posts);
    const { query, isSearching } = useSelector((state) => state.search);
    const [activeSubreddit, setActiveSubreddit] = useState("popular");

    useEffect(() => {
        dispatch(loadPosts(activeSubreddit));
    }, [dispatch, activeSubreddit]);

    useEffect(() => {
        if (!query) {
            dispatch(clearSearch());
            return;
        }
        const results = posts.filter(
            (post) =>
                post.title.toLowerCase().includes(query.toLowerCase()) ||
                post.selftext.toLowerCase().includes(query.toLowerCase()),
        );
        dispatch(setFilteredPosts(results));
    }, [query, posts, dispatch]);

    const handleSearch = useCallback(
        (value) => {
            dispatch(setQuery(value));
        },
        [dispatch],
    );

    const handlePostClick = (post) => {
        console.log("clicked post:", post.title);
    };

    const handleSubredditChange = (value) => {
        dispatch(clearSearch());
        setActiveSubreddit(value);
    };

    return (
        <div className="app">
            <Header onSearch={handleSearch} searchQuery={query} />
            <div className="layout">
                <aside className="sidebar">
                    <p className="sidebar-title">Categories</p>
                    {SUBREDDITS.map((sub) => (
                        <button
                            key={sub.value}
                            className={`filter-btn ${activeSubreddit === sub.value && !isSearching ? "active" : ""}`}
                            onClick={() => handleSubredditChange(sub.value)}
                        >
                            {sub.label}
                        </button>
                    ))}
                </aside>
                <main className="feed">
                    {isSearching && (
                        <p className="search-label">
                            Results for "<strong>{query}</strong>"
                        </p>
                    )}
                    <PostList onPostClick={handlePostClick} />
                </main>
            </div>
        </div>
    );
}

export default App;
