// Criando o Map de estoque
const estoque = new Map();

// set() — inserindo produtos
estoque.set("P001", {
  nome: "Mouse Gamer",
  quantidade: 15,
  preco: 89.90
});

// get() — buscando produto
console.log(estoque.get("P001"));

// has() — verificando existência
console.log(estoque.has("P001"));

// size — total de itens
console.log(estoque.size);
