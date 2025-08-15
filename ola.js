// function imprimirIngredientes(porcoes){
//     console.log(ingred);
//     return ingred;

// }

// function imprimirReeceita(){
//     const receita = `bla`;
// console.log(receita);
// return receita;

// }

// const ingredientes = imprimirIngredientes(200);
// const recei = imprimirReceita();

// let = final = ingredientes + `\n` + recei;

// final = final.replaceAll("a","u");

// final = final.replaceAll("e","u");
// console.log(final);

function imprimirPassoAPasso() {
    // mostrando passo a passo
const receita = `1. bata bem os ovos no liquidificador.
                \n2. Acrescente o leite condensado e o leite, e bata novamente.
                \n3. Derreta o açúcar na panela até ficar moreno, acrescente a água e deixe engrossar. 
                \n4. Coloque em uma forma redonda e despeje a massa do pudim por cima. 
                \n5. Asse em forno médio por 45 minutos, com a assadeira redonda dentro de uma maior com água. 
                \n6. Espete um garfo para ver se está bem assado. \n7. Deixe esfriar e desenforme.`
    return receita;
}

function adaptarIngredientes(porcoes) {
    // ingredientes para pudim
    const leite = 1;
    const leiteNinho = 1;
    const ovos = 3;

    // exibindo
    console.log(`Receita de pudim para servir ${porcoes} alienígenas.`);
    console.log(`Para servir ${porcoes} alienígenas, precisa de ${leite*porcoes} leites.`);
    console.log(`Para servir ${porcoes} alienígenas, precisa de ${leiteNinho*porcoes} leites ninho.`);
    console.log(`Para servir ${porcoes} alienígenas, precisa de ${ovos*porcoes} ovos.`);
    console.log(imprimirPassoAPasso())
}

adaptarIngredientes(10);





    
