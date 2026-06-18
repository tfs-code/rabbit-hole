import { useSelector } from "react-redux";
import PostCard from "./PostCard";

function PostList({ onPostClick }) {
    const { posts, status, error } = useSelector((state) => state.posts);
    const { filteredPosts, isSearching } = useSelector((state) => state.search);

    const displayedPosts = isSearching ? filteredPosts : posts;

    if (status === "loading") {
        return <div className="status-message">Loading posts...</div>;
    }

    if (status === "failed") {
        return (
            <div className="status-message error">
                <p>Something went wrong: {error}</p>
                <button
                    className="retry-btn"
                    onClick={() => window.location.reload()}
                >
                    Try again
                </button>
            </div>
        );
    }

    if (isSearching && filteredPosts.length === 0) {
        return (
            <div className="status-message">
                <p>No posts found for that search.</p>
                <p style={{ fontSize: "13px", marginTop: "8px" }}>
                    Try a different term.
                </p>
            </div>
        );
    }

    if (!displayedPosts.length) {
        return <div className="status-message">No posts found.</div>;
    }

    return (
        <div className="post-list">
            {displayedPosts.map((post) => (
                <PostCard key={post.id} post={post} onClick={onPostClick} />
            ))}
        </div>
    );
}

export default PostList;
