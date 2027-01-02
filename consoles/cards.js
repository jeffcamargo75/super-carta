// Baralho: [código, console, jogo, [ano de lançamento, tamanho em KB, nota da crítica de 0 a 100, votos de jogadores]]
// Ano: primeiro lançamento naquele console. Nota e votos: MobyGames, consultado em janeiro de 2027, somando as versões do jogo.
// Tamanho: versão americana, pelos catálogos No-Intro e Redump (cópia em github.com/libretro/libretro-database); Street Fighter, placa original no código do MAME.
// Nos jogos de PlayStation, só a faixa de dados do disco, sem as faixas de música.
const CARDS = [
  ["1A", "Atari 2600", "River Raid", [1982, 4, 87, 124]],
  ["1B", "Atari 2600", "Pac-Man", [1982, 4, 62, 491]],
  ["1C", "Atari 2600", "Enduro", [1983, 4, 86, 25]],
  ["1D", "Atari 2600", "Pitfall!", [1982, 4, 87, 145]],
  ["2A", "Nintendinho", "The Legend of Zelda", [1986, 128, 85, 296]],
  ["2B", "Nintendinho", "Super Mario Bros.", [1985, 40, 88, 436]],
  ["2C", "Nintendinho", "Mega Man", [1987, 128, 77, 90]],
  ["2D", "Nintendinho", "Contra", [1988, 128, 89, 145]],
  ["3A", "Master System", "Alex Kidd in Miracle World", [1986, 128, 79, 85]],
  ["3B", "Master System", "Phantasy Star", [1987, 512, 87, 70]],
  ["3C", "Master System", "Shinobi", [1988, 256, 74, 133]],
  ["3D", "Fliperama", "Street Fighter", [1987, 4272, 48, 106]],
  ["4A", "Mega Drive", "Road Rash", [1991, 768, 80, 89]],
  ["4B", "Mega Drive", "Sonic the Hedgehog", [1991, 512, 83, 380]],
  ["4C", "Mega Drive", "Streets of Rage", [1991, 512, 77, 167]],
  ["4D", "Mega Drive", "Golden Axe", [1989, 512, 76, 324]],
  ["5A", "Super Nintendo", "Super Mario Kart", [1992, 512, 90, 209]],
  ["5B", "Super Nintendo", "Mortal Kombat", [1993, 2048, 78, 364]],
  ["5C", "Super Nintendo", "Donkey Kong Country", [1994, 4096, 86, 277]],
  ["5D", "Super Nintendo", "Top Gear", [1992, 512, 82, 17]],
  ["6A", "Game Boy", "Tetris", [1989, 32, 93, 166]],
  ["6B", "Game Boy", "Pokémon Red/Blue", [1996, 1024, 89, 103]],
  ["6C", "Game Boy", "Super Mario Land", [1989, 64, 80, 134]],
  ["6D", "Game Boy", "Kirby's Dream Land", [1992, 256, 76, 79]],
  ["7A", "Nintendo 64", "Super Smash Bros.", [1999, 16384, 76, 116]],
  ["7B", "Nintendo 64", "Banjo-Kazooie", [1998, 16384, 88, 112]],
  ["7C", "Nintendo 64", "GoldenEye 007", [1997, 12288, 93, 231]],
  ["7D", "Nintendo 64", "Mario Party", [1998, 32768, 78, 59]],
  ["8A", "PlayStation", "Crash Bandicoot", [1996, 617472, 80, 102]],
  ["8B", "PlayStation", "Gran Turismo", [1997, 677888, 95, 104]],
  ["8C", "PlayStation", "Resident Evil", [1996, 664576, 85, 217]],
  ["8D", "PlayStation", "Tekken", [1995, 141312, 84, 68]],
  ["S", "", "Supercarta", []]
];
// A 33ª carta, a Supercarta, não é um jogo: vence qualquer carta, menos as de letra A, sem escolher atributo.
const SUPER = CARDS.length - 1;
