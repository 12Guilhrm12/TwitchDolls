const tmi = require('tmi.js');       
const express = require('express');   
const http = require('http');       
const WebSocket = require('ws');      

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

// Server WS
const server = http.createServer(app);
server.listen(PORT, () => console.log(`Overlay rodando em http://localhost:${PORT}`));

const wss = new WebSocket.Server({ server }); 

wss.on('connection', ws => {
    console.log('Frontend conectado via WebSocket');
});

// TMI
const client = new tmi.Client({
    options: { debug: true },
    connection: {
        reconnect: true,
        secure: true
    },
    channels: [ '12guilhrm12' ] // Change to your CHANNEL
});

client.connect();

client.on('message', (channel, tags, message, self) => {
    if(self) return;

    const user = tags['display-name'] || tags['username'];
    const msgData = { user, message };

    // Enviar para todos os clientes conectados
    wss.clients.forEach(client => {
        if(client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(msgData));
        }
    });
});

