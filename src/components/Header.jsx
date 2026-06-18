function Header({ onSearch, searchQuery }) {
    return (
        <header className="header">
            <div className="logo">
                <span className="logo-icon">🐇</span>
                <span className="logo-text">RabbitHole</span>
            </div>
            <div className="search-bar">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    placeholder="Search the rabbit hole..."
                    value={searchQuery}
                    onChange={(e) => onSearch(e.target.value)}
                />
                {searchQuery && (
                    <button className="clear-btn" onClick={() => onSearch("")}>
                        ✕
                    </button>
                )}
            </div>
        </header>
    );
}

export default Header;
