// Baralho: [código, país, cidade, [população em milhares, altitude em m, temperatura média do ano em °C, chuva por ano em mm, distância do Equador em km]]
// As cidades são as capitais dos 32 países do tema Países, com os mesmos códigos.
// População: região urbana em 2020, ONU, World Urbanization Prospects 2018 (em Ottawa inclui Gatineau; em Nova Délhi é a aglomeração de Délhi).
// Altitude: lista "List of capital cities by elevation" da Wikipédia em inglês, consultada em janeiro de 2027.
// Temperatura e chuva: médias de 1991 a 2020 nos artigos das cidades na Wikipédia em inglês. Exceções: Camberra (1991 a 2010), Luanda (temperatura de 2001 a 2025, chuva de 1961 a 1990) e San José (período não informado).
// Distância do Equador: calculada pela latitude da ONU. Pretória é a sede do governo da África do Sul, que tem três capitais.
const CARDS = [
  ["1A", "Brasil", "Brasília", [4646, 1079, 21.4, 1479, 1755]],
  ["1B", "Argentina", "Buenos Aires", [15154, 10, 18.1, 1258, 3848]],
  ["1C", "Chile", "Santiago", [6767, 521, 16, 286, 3720]],
  ["1D", "Peru", "Lima", [10719, 154, 19.6, 10, 1339]],
  ["2A", "Estados Unidos", "Washington", [5322, 2, 15.2, 1062, 4325]],
  ["2B", "Canadá", "Ottawa", [1393, 74, 6.5, 930, 5050]],
  ["2C", "México", "Cidade do México", [21782, 2240, 18.1, 847, 2160]],
  ["2D", "Costa Rica", "San José", [1400, 1146, 22.6, 1971, 1104]],
  ["3A", "França", "Paris", [11017, 34, 12.8, 634, 5432]],
  ["3B", "Alemanha", "Berlim", [3562, 34, 9.9, 532, 5840]],
  ["3C", "Itália", "Roma", [4257, 14, 16.4, 752, 4658]],
  ["3D", "Espanha", "Madri", [6618, 667, 15.4, 416, 4494]],
  ["4A", "Portugal", "Lisboa", [2957, 15, 17.6, 794, 4305]],
  ["4B", "Reino Unido", "Londres", [9304, 14, 11.7, 615, 5727]],
  ["4C", "Noruega", "Oslo", [1041, 12, 7, 835, 6662]],
  ["4D", "Grécia", "Atenas", [3153, 153, 19.2, 433, 4220]],
  ["5A", "Egito", "Cairo", [20901, 22, 22.5, 25, 3340]],
  ["5B", "Argélia", "Argel", [2768, 1, 18.2, 685, 4087]],
  ["5C", "Nigéria", "Abuja", [3278, 777, 27.3, 1421, 1007]],
  ["5D", "Angola", "Luanda", [8330, 6, 25.6, 405, 983]],
  ["6A", "Quênia", "Nairóbi", [4735, 1795, 19.8, 749, 143]],
  ["6B", "Etiópia", "Adis Abeba", [4794, 2355, 17.1, 1056, 1004]],
  ["6C", "África do Sul", "Pretória", [2566, 1271, 19, 662, 2863]],
  ["6D", "Madagascar", "Antananarivo", [3369, 1288, 19.6, 1171, 2103]],
  ["7A", "China", "Pequim", [20463, 44, 13.3, 528, 4438]],
  ["7B", "Japão", "Tóquio", [37393, 17, 15.8, 1598, 3968]],
  ["7C", "Índia", "Nova Délhi", [30291, 210, 25.2, 774, 3188]],
  ["7D", "Coreia do Sul", "Seul", [9963, 33, 12.8, 1418, 4177]],
  ["8A", "Austrália", "Camberra", [457, 605, 13.7, 580, 3923]],
  ["8B", "Nova Zelândia", "Wellington", [415, 10, 13.1, 1319, 4591]],
  ["8C", "Indonésia", "Jacarta", [10770, 8, 28.2, 1933, 691]],
  ["8D", "Turquia", "Ancara", [5118, 938, 12.6, 414, 4439]],
  ["S", "", "Supercarta", []]
];
// A 33ª carta, a Supercarta, não é uma cidade: vence qualquer carta, menos as de letra A, sem escolher atributo.
const SUPER = CARDS.length - 1;
