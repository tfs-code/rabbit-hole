const mockPosts = [
    {
        id: "1",
        title: "What is the most underrated programming language?",
        author: "u/codewizard99",
        subreddit: "programming",
        ups: 4521,
        num_comments: 312,
        selftext:
            "I have been using Elixir for 2 years and nobody talks about it enough.",
        url: "https://reddit.com",
        created_utc: 1718000000,
    },
    {
        id: "2",
        title: "I built a full stack app in a weekend, here is what I learned",
        author: "u/devdiary",
        subreddit: "webdev",
        ups: 9823,
        num_comments: 541,
        selftext: "Sleep is optional. Coffee is not.",
        url: "https://reddit.com",
        created_utc: 1718001000,
    },
    {
        id: "3",
        title: "TIL that honey never expires — archaeologists found 3000 year old honey in Egyptian tombs",
        author: "u/funfactfriday",
        subreddit: "todayilearned",
        ups: 78432,
        num_comments: 1203,
        selftext: "",
        url: "https://reddit.com",
        created_utc: 1718002000,
    },
    {
        id: "4",
        title: "My cat learned to open doors. I am no longer safe in my own home.",
        author: "u/catlady42",
        subreddit: "cats",
        ups: 32100,
        num_comments: 892,
        selftext: "She has been watching me for months. Planning.",
        url: "https://reddit.com",
        created_utc: 1718003000,
    },
    {
        id: "5",
        title: "What small habit completely changed your life?",
        author: "u/selfimprovementguru",
        subreddit: "AskReddit",
        ups: 54231,
        num_comments: 7823,
        selftext: "",
        url: "https://reddit.com",
        created_utc: 1718004000,
    },
    {
        id: "6",
        title: "Rate my battlestation setup — finally got the triple monitor working",
        author: "u/pcmasterrace_uk",
        subreddit: "pcmasterrace",
        ups: 12400,
        num_comments: 432,
        selftext: "Took 3 hours to get the colours calibrated but worth it.",
        url: "https://reddit.com",
        created_utc: 1718005000,
    },
    {
        id: "7",
        title: "Scientists discover new deep sea creature that looks like it is from another planet",
        author: "u/oceanexplorer",
        subreddit: "science",
        ups: 61200,
        num_comments: 943,
        selftext: "",
        url: "https://reddit.com",
        created_utc: 1718006000,
    },
    {
        id: "8",
        title: "How do you stay motivated when learning to code gets hard?",
        author: "u/bootcampsurviver",
        subreddit: "learnprogramming",
        ups: 8921,
        num_comments: 654,
        selftext:
            "I am 3 months in and hitting a wall. Any advice appreciated.",
        url: "https://reddit.com",
        created_utc: 1718007000,
    },
];

const mockComments = [
    {
        id: "c1",
        author: "u/replyking",
        body: "This is so true, I completely agree!",
        ups: 234,
        created_utc: 1718008000,
    },
    {
        id: "c2",
        author: "u/skeptical_sam",
        body: "Interesting take, but have you considered the other side?",
        ups: 87,
        created_utc: 1718009000,
    },
    {
        id: "c3",
        author: "u/funnybone22",
        body: "This made me laugh way harder than it should have.",
        ups: 512,
        created_utc: 1718010000,
    },
    {
        id: "c4",
        author: "u/deepthoughts99",
        body: "This actually changed how I think about this topic.",
        ups: 341,
        created_utc: 1718011000,
    },
];

export const fetchPosts = async (subreddit = "popular") => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (subreddit === "popular") return mockPosts;
    return mockPosts.filter(
        (p) => p.subreddit.toLowerCase() === subreddit.toLowerCase(),
    );
};

export const fetchPostComments = async (subreddit, postId) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return mockComments;
};

export const searchPosts = async (query) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockPosts.filter(
        (p) =>
            p.title.toLowerCase().includes(query.toLowerCase()) ||
            p.selftext.toLowerCase().includes(query.toLowerCase()),
    );
};
