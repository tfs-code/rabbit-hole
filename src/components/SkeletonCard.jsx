function SkeletonCard() {
    return (
        <div className="skeleton-card">
            <div className="skeleton-accent" />
            <div className="skeleton-content">
                <div className="skeleton-line short" />
                <div className="skeleton-line long" />
                <div className="skeleton-line medium" />
                <div className="skeleton-line tiny" />
            </div>
        </div>
    );
}

export default SkeletonCard;
