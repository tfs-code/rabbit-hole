import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadPosts } from "./features/posts/postsSlice";

function App() {
    const dispatch = useDispatch();
    const { posts, status, error } = useSelector((state) => state.posts);

    useEffect(() => {
        dispatch(loadPosts("popular"));
    }, [dispatch]);

    if (status === "loading") return <p>Loading...</p>;
    if (status === "failed") return <p>Error: {error}</p>;

    return (
        <div>
            <h1>RabbitHole</h1>
            {posts.map((post) => (
                <div key={post.id}>
                    <p>{post.title}</p>
                    <p>
                        r/{post.subreddit} — ⬆️ {post.ups}
                    </p>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default App;
