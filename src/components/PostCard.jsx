function PostCard({ post, onClick }) {
    const formatNumber = (num) => {
        if (num >= 1000) return (num / 1000).toFixed(1) + "k";
        return num;
    };

    return (
        <div className="post-card" onClick={() => onClick(post)}>
            <div className="post-card-accent" />
            <div className="post-card-content">
                <div className="post-meta">
                    <span className="subreddit-badge">r/{post.subreddit}</span>
                    <span className="post-author">{post.author}</span>
                </div>
                <h2 className="post-title">{post.title}</h2>
                {post.selftext && (
                    <p className="post-excerpt">{post.selftext}</p>
                )}
                <div className="post-footer">
                    <span className="post-stat upvote">
                        ▲ {formatNumber(post.ups)}
                    </span>
                    <span className="post-stat">
                        💬 {formatNumber(post.num_comments)}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default PostCard;
