// Baralho: [código, grupo, herói, [força, velocidade, inteligência, luta, ano de estreia]]
// Força, velocidade, inteligência e luta: notas de 0 a 100, estimativas não oficiais do banco público github.com/akabab/superhero-api (MIT), consultado em janeiro de 2027. Luta é o campo "combat".
// Estreia: ano da primeira aparição nos quadrinhos, conferido na "List of Marvel Comics first appearances" da Wikipédia em inglês (Deadpool: no próprio banco de dados).
// Capitã Marvel é Carol Danvers, que estreou em 1968 ainda sem esse nome. Homem-Formiga é Scott Lang.
// Em todos os atributos vence o maior número; no ano, portanto, vence o herói mais novo.
const CARDS = [
  ["1A", "Vingadores", "Homem de Ferro", [85, 58, 100, 64, 1963]],
  ["1B", "Vingadores", "Thor", [100, 83, 69, 100, 1962]],
  ["1C", "Vingadores", "Hulk", [100, 63, 88, 85, 1962]],
  ["1D", "Vingadores", "Capitão América", [19, 38, 69, 100, 1941]],
  ["2A", "Vingadores", "Viúva Negra", [13, 33, 75, 100, 1964]],
  ["2B", "Vingadores", "Gavião Arqueiro", [12, 21, 56, 80, 1964]],
  ["2C", "Vingadores", "Feiticeira Escarlate", [10, 29, 100, 80, 1964]],
  ["2D", "Vingadores", "Visão", [72, 54, 100, 70, 1968]],
  ["3A", "Reforços", "Pantera Negra", [16, 30, 88, 100, 1966]],
  ["3B", "Reforços", "Capitã Marvel", [88, 71, 84, 90, 1968]],
  ["3C", "Reforços", "Homem-Formiga", [18, 17, 75, 30, 1979]],
  ["3D", "Reforços", "Doutor Estranho", [10, 12, 100, 60, 1963]],
  ["4A", "X-Men", "Wolverine", [32, 50, 63, 100, 1974]],
  ["4B", "X-Men", "Ciclope", [10, 23, 75, 80, 1963]],
  ["4C", "X-Men", "Tempestade", [10, 47, 75, 75, 1975]],
  ["4D", "X-Men", "Jean Grey", [80, 21, 94, 70, 1963]],
  ["5A", "X-Men", "Professor X", [8, 12, 100, 32, 1963]],
  ["5B", "X-Men", "Vampira", [10, 12, 75, 80, 1981]],
  ["5C", "X-Men", "Fera", [48, 38, 94, 85, 1963]],
  ["5D", "X-Men", "Noturno", [10, 47, 50, 80, 1975]],
  ["6A", "Quarteto", "Senhor Fantástico", [10, 18, 100, 64, 1961]],
  ["6B", "Quarteto", "Mulher Invisível", [10, 27, 88, 56, 1961]],
  ["6C", "Quarteto", "Tocha Humana", [11, 63, 63, 42, 1961]],
  ["6D", "Quarteto", "Coisa", [84, 21, 75, 80, 1961]],
  ["7A", "Guardiões", "Senhor das Estrelas", [20, 33, 69, 70, 1976]],
  ["7B", "Guardiões", "Gamora", [85, 42, 75, 100, 1975]],
  ["7C", "Guardiões", "Rocket", [5, 23, 50, 64, 1976]],
  ["7D", "Guardiões", "Groot", [85, 33, 75, 64, 1960]],
  ["8A", "Urbanos", "Homem-Aranha", [55, 67, 90, 85, 1962]],
  ["8B", "Urbanos", "Demolidor", [13, 25, 75, 100, 1964]],
  ["8C", "Urbanos", "Justiceiro", [16, 21, 69, 100, 1974]],
  ["8D", "Urbanos", "Deadpool", [32, 50, 69, 100, 1991]],
  ["S", "", "Supercarta", []]
];
// A 33ª carta, a Supercarta, não é um herói: vence qualquer carta, menos as de letra A, sem escolher atributo.
const SUPER = CARDS.length - 1;
