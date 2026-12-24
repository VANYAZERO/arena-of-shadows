# Arena of Shadows: PeerServer

Signaling server for the game's 1v1 mode. Endpoint: `wss://<your-host>/peerjs`.
Game data goes peer to peer over WebRTC, not through this server.

## 1. Push to GitHub
Create an empty repository on github.com (no README, no .gitignore), then in this folder:

    git init
    git add .
    git commit -m "Arena of Shadows PeerServer"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/arena-of-shadows-server.git
    git push -u origin main

## 2. Deploy on Render
1. dashboard.render.com > New > Web Service > connect the repository.
2. Language: Node. Branch: main. Root Directory: empty.
3. Build Command: `npm ci`
4. Start Command: `npm start`
5. Instance type: Free. Health Check Path (under Advanced): `/health`
6. Do not add a PORT variable; Render provides it.
7. Deploy. The log should say `signaling at /peerjs`.

Alternative: New > Blueprint reads `render.yaml` and fills these in.

## 3. Point the game at the server
Copy the hostname shown on the service page (it may have a random suffix).
In `client/fight.html`, replace `YOUR-SERVICE.onrender.com`, keeping the quotes.
Host name only: no `https://`, no trailing `/`, no `/peerjs`.

## 4. Check
- `https://<your-host>/health` shows `{"status":"ok"}`
- `https://<your-host>/peerjs/id` shows a random ID
- Open the game on two devices: create a room on one, join with the code on the other.
  The Render log shows two `connected` lines.

Give both players the same updated `fight.html`. A player on the old file uses
the public PeerJS cloud and cannot find rooms on your server.

## Limits
- A free service sleeps after 15 minutes without traffic and takes about a minute to wake.
  If creating a room fails right after a break, wait a minute and try again.
- Keep one instance: connected players are held in memory.
- No TURN server of your own is configured. PeerJS's built-in STUN/TURN defaults stay in use,
  with no uptime guarantee, so some strict or mobile networks may fail to connect.
