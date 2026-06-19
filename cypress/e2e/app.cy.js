describe("RabbitHole App", () => {
    beforeEach(() => {
        cy.visit("http://localhost:5173");
    });

    it("loads the homepage and shows the header", () => {
        cy.contains("RabbitHole").should("be.visible");
    });

    it("shows the search bar", () => {
        cy.get('input[placeholder="Search the rabbit hole..."]').should(
            "be.visible",
        );
    });

    it("shows posts after loading", () => {
        cy.get(".post-card", { timeout: 5000 }).should(
            "have.length.greaterThan",
            0,
        );
    });

    it("filters posts when searching", () => {
        cy.get('input[placeholder="Search the rabbit hole..."]').type("cat");
        cy.get(".search-label").should("contain", "cat");
    });

    it("clears search when clear button is clicked", () => {
        cy.get('input[placeholder="Search the rabbit hole..."]').type("cat");
        cy.get(".clear-btn").click();
        cy.get('input[placeholder="Search the rabbit hole..."]').should(
            "have.value",
            "",
        );
    });

    it("navigates to post detail when a post is clicked", () => {
        cy.get(".post-card", { timeout: 5000 }).first().click();
        cy.get(".detail-title").should("be.visible");
        cy.get(".back-btn").should("be.visible");
    });

    it("navigates back to feed when back button is clicked", () => {
        cy.get(".post-card", { timeout: 5000 }).first().click();
        cy.get(".back-btn").click();
        cy.get(".post-list").should("be.visible");
    });

    it("filters by subreddit category", () => {
        cy.contains("🐈 Cats").click();
        cy.get(".post-card", { timeout: 5000 }).should(
            "have.length.greaterThan",
            0,
        );
    });
});
