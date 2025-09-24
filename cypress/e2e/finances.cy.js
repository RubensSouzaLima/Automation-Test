describe('Transações', () => {

    //Hooks -> executar antes ou depois / de cada ou de todos os testes
    //before
    //after
    //before each
    //aftereach

    beforeEach(() =>{
        cy.visit("https://dev-finance.netlify.app")
    });

    it('Cadastrar uma entrada', ()=> {              
        criarTransacao("Freela", 250)
        cy.get("tbody tr td.description").should("have.text", "Freela")
    });

    it('Cadastrar uma saída', () =>{
        criarTransacao("Cinema", -45)
        cy.get("tbody tr td.description").should("have.text", "Cinema")
    });

    it('Excluir transação', () => {
        criarTransacao("Freela",100)
        criarTransacao("Mesada",10)

        //cy.contains(".description", "Freela") //td --> referência
        //    .parent() // tr
        //    .find('img') // elemento que a gente precisa
        //    .click()

        cy.contains(".description", "Freela")
            .siblings()
            .children('img')
            .click()

        cy.get('tbody tr').should("have.length", 1)
    });
});

function criarTransacao(descricao, valor) {
    cy.contains("Nova Transação").click()
    cy.get('#description').type(descricao)   
    cy.get('#amount').type(valor) 
    cy.get('#date').type("2025-09-10")    

    cy.contains('button', 'Salvar').click()
}