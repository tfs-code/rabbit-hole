import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    loadComments,
    clearComments,
} from "../features/comments/commentsSlice";

function PostDetail() {
    const { subreddit, postId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const post = useSelector((state) =>
        state.posts.posts.find((p) => p.id === postId),
    );
    const { comments, status, error } = useSelector((state) => state.comments);

    useEffect(() => {
        dispatch(loadComments({ subreddit, postId }));
        return () => dispatch(clearComments());
    }, [dispatch, subreddit, postId]);

    const formatNumber = (num) => {
        if (num >= 1000) return (num / 1000).toFixed(1) + "k";
        return num;
    };

    const formatDate = (utc) => {
        return new Date(utc * 1000).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    if (!post) {
        return (
            <div className="detail-wrapper">
                <button className="back-btn" onClick={() => navigate("/")}>
                    ← Back
                </button>
                <div className="status-message">Post not found.</div>
            </div>
        );
    }

    return (
        <div className="detail-wrapper">
            <button className="back-btn" onClick={() => navigate("/")}>
                ← Back to RabbitHole
            </button>

            <div className="detail-post">
                <div className="post-meta">
                    <span className="subreddit-badge">r/{post.subreddit}</span>
                    <span className="post-author">{post.author}</span>
                    <span className="post-date">
                        {formatDate(post.created_utc)}
                    </span>
                </div>

                <h1 className="detail-title">{post.title}</h1>

                {post.selftext && (
                    <p className="detail-body">{post.selftext}</p>
                )}

                <div className="post-footer">
                    <span className="post-stat upvote">
                        ▲ {formatNumber(post.ups)}
                    </span>
                    <span className="post-stat">
                        💬 {formatNumber(post.num_comments)} comments
                    </span>
                </div>
            </div>

            <div className="comments-section">
                <h2 className="comments-title">Comments</h2>

                {status === "loading" && (
                    <div className="status-message">Loading comments...</div>
                )}

                {status === "failed" && (
                    <div className="status-message error">
                        Failed to load comments: {error}
                    </div>
                )}

                {status === "succeeded" && comments.length === 0 && (
                    <div className="status-message">No comments yet.</div>
                )}

                {status === "succeeded" &&
                    comments.map((comment) => (
                        <div key={comment.id} className="comment-card">
                            <div className="comment-header">
                                <span className="comment-author">
                                    {comment.author}
                                </span>
                                <span className="comment-date">
                                    {formatDate(comment.created_utc)}
                                </span>
                                <span className="post-stat upvote">
                                    ▲ {formatNumber(comment.ups)}
                                </span>
                            </div>
                            <p className="comment-body">{comment.body}</p>
                        </div>
                    ))}
            </div>
        </div>
    );
}

export default PostDetail;
