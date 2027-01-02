# Super Carta Países

Jogo de cartas de países para duas pessoas no navegador. As duas abrem o mesmo endereço, tocam em Jogar online e a partida começa, sem conta.

Cada tema fica na sua pasta e no seu endereço: `paises/` abre em https://jeffcamargo75.github.io/super-carta/paises/. Dentro dela:

- `cards.js`: as 33 cartas (8 grupos de 4, de 1A a 8D, mais a Supercarta, que não é um país e vence sempre). Dados do CIA World Factbook.
- `rules.js`: regras da partida.
- `net.js`: conexão entre os dois navegadores, cifrada, por retransmissores MQTT públicos (EMQX, Mosquitto e HiveMQ).
- `index.html`: telas.

Bandeiras: [flag-icons](https://github.com/lipis/flag-icons) (MIT). Conexão: [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT).

`consoles/` abre em https://jeffcamargo75.github.io/super-carta/consoles/ e usa a mesma conexão (`../paises/net.js` e `../paises/mqtt.min.js`). Tem cartas, regras e telas próprias: são quatro atributos, e no ano vence o jogo mais antigo. As fontes dos números estão em `consoles/cards.js`. Os desenhos em `consoles/img/` são originais, gerados por `consoles/art.py`.
