// Atividade JS ->

let nomeDoProduto = 'bolacha';
let preçoDoProduto = 7;
let quantidadeEmEstoque = 50;
let mensagem = `O produto ${nomeDoProduto} custa R$${preçoDoProduto}, e temos ${quantidadeEmEstoque} unidades em estoque`;

console.log(mensagem)

// Atividade 1

let idade = 17;
    console.log('Será que você já pode tirar habilitação?')

if (idade >= 18) {
    console.log('Pode tirar habilitação')
} else {
    console.log('Ainda não pode tirar habilitação')
}

// Atividade 2

let num1 = 80;
let num2 = 50

if (num1 > num2) {
    console.log('O primeiro número é maior que o segundo!')
} else {
    console.log('O primeiro número é menor que o segundo!')
}

// Atividade 3

function mediaDeAprovado(nota1, nota2, nota3, nota4) {

    media = (nota1 + nota2 + nota3 + nota4) / 4;

    if (media >= 7 ) {
        console.log('Aluno Aprovado')
    }

    if (media >= 5 && media < 7) {
        console.log('Prova para tentar recuperar a média')
    }
    
    if (media < 5) {
        console.log('Aluno reprovado')
    }
}

mediaDeAprovado(5, 5, 5, 5);

// Atividade 4

let idadeDoUsuario = 20;
let temConvite = true;

if (idadeDoUsuario >= 18 && temConvite == true ) {
    console.log('Pode entrar!')
} else {
    console.log('Você não pode entrar!')
}

// Atividade 5

let valorDaCompra = 275;
let valorFinal;

    console.log('DESCONTO PARA COMPRAS COM O VALOR MAIOR DE R$100,00')
    valorFinal = (valorDaCompra) - valorDaCompra * 0.1;

    if (valorDaCompra > 100) {
        console.log(`Você ganhou o desconto :) !!!!! valor final: ${valorFinal} `);
    } else {
        console.log(`Você não ganhou o desconto :( valor final: ${valorDaCompra}`)
    }
    
// Atividade 6

function horaDoDia(hora) {

    if (hora >= 5 && hora <= 7 ) {
        console.log(`Bom dia! agora são ${hora}.AM`)
    }

   if (hora >= 12 && hora <= 17) {
        console.log(`Boa tarde! agora são ${hora}.PM`)
   }

   if (hora >= 18 && hora <= 23) {
        console.log(`Boa nooite! agora são ${hora}PM`)
   }

   if (hora >= 0 && hora <= 4) {
        console.log(`Boa Madrugada! agora são ${hora}.AM`)
   }
}   

horaDoDia(3);
  