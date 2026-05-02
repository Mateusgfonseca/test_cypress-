describe('Testando demoQA', () => {
  it('Acessar site', () => {
    cy.visit('https://demoqa.com/')
    
    cy.get('#root a[href="/elements"] div.card-up').click();  
    cy.get('div.element-group:nth-of-type(1) #item-0 span.text').click();
    
  })
})