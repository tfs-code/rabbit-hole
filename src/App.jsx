import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Routes, Route, useNavigate } from "react-router-dom";
import { loadPosts } from "./features/posts/postsSlice";
import {
    setQuery,
    setFilteredPosts,
    clearSearch,
} from "./features/search/searchSlice";
import Header from "./components/Header";
import PostList from "./components/PostList";
import PostDetail from "./pages/PostDetail";

const SUBREDDITS = [
    { label: "🔥 Popular", value: "popular" },
    { label: "💻 Programming", value: "programming" },
    { label: "🌐 Web Dev", value: "webdev" },
    { label: "🐈 Cats", value: "cats" },
    { label: "🔬 Science", value: "science" },
    { label: "🎮 Gaming", value: "gaming" },
    { label: "💬 AskReddit", value: "AskReddit" },
];

function HomePage({ activeSubreddit, setActiveSubreddit, onPostClick }) {
    const dispatch = useDispatch();
    const { posts } = useSelector((state) => state.posts);
    const { query, isSearching } = useSelector((state) => state.search);
    const [sidebarOpen, setSidebarOpen] = useState(false);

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

    const handleSubredditChange = (value) => {
        dispatch(clearSearch());
        setActiveSubreddit(value);
        setSidebarOpen(false);
    };

    return (
        <div className="layout">
            <button
                className="hamburger"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle menu"
            >
                {sidebarOpen ? "✕" : "☰"}
            </button>

            <div
                className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`}
                onClick={() => setSidebarOpen(false)}
            />

            <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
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
                <PostList onPostClick={onPostClick} />
            </main>
        </div>
    );
}

function App() {
    const dispatch = useDispatch();
    const { query } = useSelector((state) => state.search);
    const [activeSubreddit, setActiveSubreddit] = useState("popular");
    const navigate = useNavigate();

    const handleSearch = useCallback(
        (value) => {
            dispatch(setQuery(value));
        },
        [dispatch],
    );

    const handlePostClick = (post) => {
        navigate(`/r/${post.subreddit}/comments/${post.id}`);
    };

    return (
        <div className="app">
            <Header onSearch={handleSearch} searchQuery={query} />
            <Routes>
                <Route
                    path="/"
                    element={
                        <HomePage
                            activeSubreddit={activeSubreddit}
                            setActiveSubreddit={setActiveSubreddit}
                            onPostClick={handlePostClick}
                        />
                    }
                />
                <Route
                    path="/r/:subreddit/comments/:postId"
                    element={<PostDetail />}
                />
            </Routes>
        </div>
    );
}

export default App;
