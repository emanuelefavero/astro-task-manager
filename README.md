# Astro Task Manager

Versione Astro del [Task Manager](https://github.com/emanuelefavero/ex-react-task-manager) sviluppato durante il mio corso web dev.

## Sviluppo locale

- Avvia il [backend del corso](https://github.com/boolean-it/react-task-manager-back) con `npm install` e `npm start` nella sua cartella. L’indirizzo predefinito è `http://localhost:3001`.

- Avvia Astro in questa cartella:

```sh
npm install
cp -n .env.example .env
npm run dev
```

- Apri `http://localhost:4321` nel browser.

## Build e preview

```sh
npm run typecheck
npm run build
npm run preview
```

> Il server Node deve poter raggiungere l’API mentre l’app è in esecuzione.
