const Atracao = require("./Atracao");
const Fila = require("./Fila");
const Visitante = require("./Visitante");

const atracao1 = new Atracao(
  "Montanha Russa",
  "Aventura",
  20,
  "10:00-18:00",
  "12+",
  ["VIP", "PASSE ANUAL"]
);

const atracao2 = new Atracao("Bate Bate", "Família", 15, "10:00-20:00", "L", [
  "PASSE ANUAL",
]);

const Visitante1 = new Visitante(
  "João Silva",
  "123.456.789-00",
  "15/05/1990",
  "joao.silva@example.com",
  "VIP"
);
const Visitante2 = new Visitante(
  "Maria Oliveira",
  "987.654.321-00",
  "22/08/1985",
  "maria.oliveira@example.com",
  "VIP"
);
const Visitante3 = new Visitante(
  "Carlos Pereira",
  "456.789.123-00",
  "30/11/2000",
  "carlos.pereira@example.com",
  "Regular"
);

Visitante1.setCartao("4111111111111111", "12/25", "123", "João Silva");
console.log(Visitante1.getCartao().getDadosCartao());

atracao1.entrarNaFila(Visitante2);
atracao1.entrarNaFila(Visitante1);
atracao1.entrarNaFila(Visitante3);

let filas = Visitante1.getFilas();
filas.forEach((fila) => {
  fila.getAtracao().getNome();
  fila.verPosicao(Visitante1.getCpf());
  console.log(fila.verPosicao(Visitante1.getCpf()));
});

console.log(Visitante1.historicoVisitas);
