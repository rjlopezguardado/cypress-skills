context("GET /users", () => {
  it("gets a list of users", () => {
    cy.request("GET", "https://pokeapi.co/api/v2/pokemon/pikachu").then((response) => {
      expect(response.status).to.eq(200)
    })
  })
})