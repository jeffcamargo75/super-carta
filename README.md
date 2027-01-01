# Super Carta Países

Jogo de cartas de países para duas pessoas no navegador. Uma cria a partida e manda o convite pelo WhatsApp; a outra toca no link e joga, sem conta.

- `cards.js`: as 33 cartas (8 grupos de 4, de 1A a 8D, mais a Supercarta, que não é um país e vence sempre). Dados do CIA World Factbook.
- `rules.js`: regras da partida.
- `net.js`: conexão entre os dois navegadores, cifrada, por retransmissores MQTT públicos (EMQX, Mosquitto e HiveMQ).
- `index.html`: telas.

Bandeiras: [flag-icons](https://github.com/lipis/flag-icons) (MIT). Conexão: [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT).
