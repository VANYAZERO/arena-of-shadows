'use strict';

// PeerJS signaling server for Arena of Shadows.
// Render terminates HTTPS/WSS at its proxy and forwards plain HTTP/WS to this process.

const http = require('http');
const express = require('express');
const { ExpressPeerServer } = require('peer');

const PORT = Number(process.env.PORT) || 10000; // Render sets PORT
const HOST = '0.0.0.0';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const server = http.createServer(app);

// PeerServer appends "peerjs" to `path`, so path "/" gives:
//   WebSocket signaling: /peerjs
//   HTTP id endpoint:    /peerjs/id
// The client in fight.html must use the same `path` and `key`.
const peerServer = ExpressPeerServer(server, {
  path: '/',
  key: 'peerjs',
  proxied: true,
  allow_discovery: false, // room codes cannot be listed
});

app.use(peerServer);

peerServer.on('connection', (client) => console.log(`connected    ${client.getId()}`));
peerServer.on('disconnect', (client) => console.log(`disconnected ${client.getId()}`));
peerServer.on('error', (error) => console.error('PeerServer error:', error.message));

server.listen(PORT, HOST, () => {
  console.log(`PeerServer listening on ${HOST}:${PORT}, signaling at /peerjs`);
});
