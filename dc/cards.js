// Baralho: [código, grupo, herói, [força, velocidade, inteligência, luta, ano de estreia]]
// Força, velocidade, inteligência e luta, de 0 a 100: estimativas do Superhero Database, um site de fãs, pela cópia pública em github.com/akabab/superhero-api. A DC não publica números oficiais.
// Ano de estreia: primeira aparição nos quadrinhos, conferida na Wikipédia em inglês em janeiro de 2027. Vence o mais novo.
// Versões: Flash é Barry Allen, Lanterna Verde é Hal Jordan, Mulher-Gavião é Kendra Saunders, Batgirl é Barbara Gordon, Robin é Damian Wayne, Batwoman é Kate Kane,
// Supergirl é Kara Zor-El, Superboy é Kon-El, Canário Negro é Dinah Drake, Eléktron é Ray Palmer, Besouro Azul é Jaime Reyes. Asa Noturna conta de quando Dick Grayson adotou esse nome.
const CARDS = [
  ["1A", "Liga da Justiça", "Superman", [100, 100, 94, 85, 1938]],
  ["1B", "Liga da Justiça", "Batman", [26, 27, 100, 100, 1939]],
  ["1C", "Liga da Justiça", "Mulher-Maravilha", [100, 79, 88, 100, 1941]],
  ["1D", "Liga da Justiça", "Flash", [48, 100, 88, 60, 1956]],
  ["2A", "Liga da Justiça", "Lanterna Verde", [90, 75, 69, 70, 1959]],
  ["2B", "Liga da Justiça", "Aquaman", [85, 79, 81, 80, 1941]],
  ["2C", "Liga da Justiça", "Caçador de Marte", [95, 92, 100, 85, 1955]],
  ["2D", "Liga da Justiça", "Mulher-Gavião", [28, 53, 50, 72, 1999]],
  ["3A", "Família Batman", "Asa Noturna", [11, 33, 88, 100, 1984]],
  ["3B", "Família Batman", "Batgirl", [11, 33, 88, 90, 1967]],
  ["3C", "Família Batman", "Robin", [8, 33, 69, 65, 2006]],
  ["3D", "Família Batman", "Batwoman", [8, 29, 81, 80, 2006]],
  ["4A", "Jovens Titãs", "Ciborgue", [53, 42, 75, 64, 1980]],
  ["4B", "Jovens Titãs", "Ravena", [10, 29, 50, 40, 1980]],
  ["4C", "Jovens Titãs", "Estelar", [80, 33, 50, 70, 1980]],
  ["4D", "Jovens Titãs", "Mutano", [28, 50, 50, 40, 1965]],
  ["5A", "Família Superman", "Supergirl", [100, 100, 94, 75, 1959]],
  ["5B", "Família Superman", "Superboy", [95, 83, 75, 60, 1993]],
  ["5C", "Família Superman", "Krypto", [80, 100, 9, 40, 1955]],
  ["5D", "Família Superman", "Bizarro", [95, 100, 38, 85, 1958]],
  ["6A", "Heróis das ruas", "Arqueiro Verde", [12, 35, 81, 90, 1941]],
  ["6B", "Heróis das ruas", "Canário Negro", [8, 33, 63, 80, 1947]],
  ["6C", "Heróis das ruas", "Raio Negro", [11, 53, 50, 75, 1977]],
  ["6D", "Heróis das ruas", "Questão", [14, 27, 81, 80, 1967]],
  ["7A", "Magia", "Shazam", [100, 88, 88, 75, 1940]],
  ["7B", "Magia", "Zatanna", [10, 23, 81, 56, 1964]],
  ["7C", "Magia", "John Constantine", [10, 8, 63, 65, 1985]],
  ["7D", "Magia", "Senhor Destino", [16, 25, 81, 50, 1940]],
  ["8A", "Poder curioso", "Stargirl", [80, 25, 63, 55, 1999]],
  ["8B", "Poder curioso", "Eléktron", [10, 33, 88, 60, 1961]],
  ["8C", "Poder curioso", "Besouro Azul", [34, 58, 50, 30, 2006]],
  ["8D", "Poder curioso", "Homem-Borracha", [63, 23, 50, 56, 1941]],
  ["S", "", "Supercarta", []]
];
// A 33ª carta, a Supercarta, não é um herói: vence qualquer carta, menos as de letra A, sem escolher atributo.
const SUPER = CARDS.length - 1;
