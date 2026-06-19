import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PostCard from "../components/PostCard";

const mockPost = {
    id: "1",
    title: "Test post title",
    author: "u/testuser",
    subreddit: "testsubreddit",
    ups: 1500,
    num_comments: 42,
    selftext: "This is the post body text.",
    url: "https://reddit.com",
    created_utc: 1718000000,
};

describe("PostCard", () => {
    it("renders the post title", () => {
        render(<PostCard post={mockPost} onClick={() => {}} />);
        expect(screen.getByText("Test post title")).toBeInTheDocument();
    });

    it("renders the subreddit badge", () => {
        render(<PostCard post={mockPost} onClick={() => {}} />);
        expect(screen.getByText("r/testsubreddit")).toBeInTheDocument();
    });

    it("renders the author", () => {
        render(<PostCard post={mockPost} onClick={() => {}} />);
        expect(screen.getByText("u/testuser")).toBeInTheDocument();
    });

    it("formats upvotes over 1000 with k suffix", () => {
        render(<PostCard post={mockPost} onClick={() => {}} />);
        expect(screen.getByText(/1\.5k/)).toBeInTheDocument();
    });

    it("renders the post excerpt", () => {
        render(<PostCard post={mockPost} onClick={() => {}} />);
        expect(
            screen.getByText("This is the post body text."),
        ).toBeInTheDocument();
    });

    it("calls onClick when clicked", async () => {
        const handleClick = jest.fn();
        render(<PostCard post={mockPost} onClick={handleClick} />);
        await userEvent.click(screen.getByText("Test post title"));
        expect(handleClick).toHaveBeenCalledWith(mockPost);
    });
});
