let idadesQ1 = [];
let soma = 0;

for (let i = 0; i < 8; i++) {
    // Number() converte o texto do prompt em número
    let idades = Number(prompt(`Questão 1 - Digite a idade da pessoa ${i + 1}:`));
    idadesQ1[i] = idade; // Guarda no vetor
    soma += idade;

    let media = soma / 8;

    console.log("Idades cadastradas (Q1):", idadesQ1);
console.log("A média de idade das pessoas cadastradas é: " + media);



