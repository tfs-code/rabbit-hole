import { useSelector } from "react-redux";
import PostCard from "./PostCard";
import SkeletonCard from "./SkeletonCard";

function PostList({ onPostClick }) {
    const { posts, status, error } = useSelector((state) => state.posts);
    const { filteredPosts, isSearching } = useSelector((state) => state.search);

    const displayedPosts = isSearching ? filteredPosts : posts;

    if (status === "loading") {
        return (
            <div className="post-list">
                {[...Array(5)].map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
        );
    }

    if (status === "failed") {
        return (
            <div className="error-state">
                <span className="error-icon">🕳️</span>
                <h2>You fell too deep</h2>
                <p>Something went wrong loading posts.</p>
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
            <div className="empty-state">
                <span className="empty-icon">🐇</span>
                <h2>Nothing down this hole</h2>
                <p>No posts found for that search. Try a different term.</p>
            </div>
        );
    }

    if (!displayedPosts.length) {
        return (
            <div className="empty-state">
                <span className="empty-icon">🐇</span>
                <h2>Nothing here yet</h2>
                <p>No posts found in this category.</p>
            </div>
        );
    }

    return (
        <div className="post-list">
            {displayedPosts.map((post, index) => (
                <div
                    key={post.id}
                    className="post-animate"
                    style={{ animationDelay: `${index * 60}ms` }}
                >
                    <PostCard post={post} onClick={onPostClick} />
                </div>
            ))}
        </div>
    );
}

export default PostList;
