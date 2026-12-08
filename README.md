# Astro Task Manager

Versione Astro del [Task Manager](https://github.com/emanuelefavero/ex-react-task-manager) sviluppato durante il mio corso web dev. Astro legge i task sul server e invia al browser le pagine già popolate. L’app usa link e form HTML per navigare, cercare, ordinare e gestire i task.

## Sviluppo locale

Avvia il [backend del corso](https://github.com/boolean-it/react-task-manager-back) con `npm install` e `npm start` nella sua cartella. L’indirizzo predefinito è `http://localhost:3001`.

Con Node.js 22.23.4 o superiore, avvia Astro in questa cartella.

```sh
npm install
cp -n .env.example .env
npm run dev -- --background
```

Per controllare e fermare il server usa `npm run astro -- dev status` e `npm run astro -- dev stop`.

## Build e avvio

```sh
npm run typecheck
npm run build
HOST=127.0.0.1 PORT=4321 API_URL=http://localhost:3001 node dist/server/entry.mjs
```

Il server Node deve poter raggiungere l’API mentre l’app è in esecuzione.
