# Super Carta Países

Jogo de cartas de países para duas pessoas no navegador. As duas abrem o mesmo endereço, tocam em Jogar online e a partida começa, sem conta.

Cada tema fica na sua pasta e no seu endereço: `paises/` abre em https://jeffcamargo75.github.io/super-carta/paises/. Dentro dela:

- `cards.js`: as 33 cartas (8 grupos de 4, de 1A a 8D, mais a Supercarta, que não é um país e só perde para as cartas de letra A). Dados do CIA World Factbook.
- `rules.js`: regras da partida.
- `net.js`: conexão entre os dois navegadores, cifrada, por retransmissores MQTT públicos (EMQX, Mosquitto e HiveMQ).
- `index.html`: telas.

Bandeiras: [flag-icons](https://github.com/lipis/flag-icons) (MIT). Conexão: [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT).

`consoles/` abre em https://jeffcamargo75.github.io/super-carta/consoles/ e usa a mesma conexão (`../paises/net.js` e `../paises/mqtt.min.js`). Tem cartas, regras e telas próprias: são quatro atributos, e no ano vence o jogo mais antigo. As fontes dos números estão em `consoles/cards.js`. Os desenhos em `consoles/img/` são originais, gerados por `consoles/icones.py`, com o estilo comum de `consoles/icone.py`.

`cidades/` abre em https://jeffcamargo75.github.io/super-carta/cidades/ e traz as capitais dos 32 países do tema Países. Usa a conexão e as regras de `../paises/` (`net.js`, `mqtt.min.js` e `rules.js`): mudar as regras lá muda também aqui. As fontes dos números estão em `cidades/cards.js`, e os desenhos são originais, gerados por `cidades/art.py`.

`dc/` abre em https://jeffcamargo75.github.io/super-carta/dc/ e traz 32 heróis da DC. Usa a conexão, as regras e a partida de `../paises/`. As fontes dos números estão em `dc/cards.js`. Os desenhos são originais, gerados por `dc/art.py`: um ícone por herói, nas cores que ele usa, sem logos, uniformes ou arte oficial. O estilo dos ícones (fundo de raios e contorno) é comum e fica em `consoles/icone.py`.

`marvel/` abre em https://jeffcamargo75.github.io/super-carta/marvel/ e traz 32 heróis. Usa a conexão, as regras e a partida de `../paises/`. As notas são estimativas não oficiais, com as fontes em `marvel/cards.js`, e os ícones são originais, um por herói, gerados por `marvel/art.py` no estilo de `consoles/icone.py`, sem rosto, uniforme, logo ou arte oficial. Jogo de fã, sem ligação com a Marvel.

## Tema novo

Uma pasta com `cards.js`, os desenhos e um `index.html` copiado de `cidades/`. A tela e a partida são comuns (`paises/jogo.js`): a página só chama `jogo({...})` com nome, `MESA` e `GAME` próprios, atributos e imagens. Depois, uma linha em `TEMAS` no `index.html` da raiz, com a mesma `MESA`. Com duas pessoas jogando, a mesa fica trancada e o menu mostra "Ocupado"; os prazos estão no começo de `jogo.js`.
