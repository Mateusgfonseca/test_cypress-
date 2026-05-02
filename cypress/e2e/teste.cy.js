describe('Abrir o site', () => {
  it('Acessar Google', () => {
    cy.visit('https://google.com')
    
    cy.get('[name="q"]').click();
    
  })
})