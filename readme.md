# Backend készítése Webáruházhoz

Express szervert használnuk. 

## Az adatbázis

Egyetlen **termek**  táblából áll. 

id
nev
ar
leiras
created_at

## TermekModell 

Feladata, hogy lekérdezi az adatbázisból az adatokat. Ez a réteg csak az adatbázissal beszél. SQL-t írunk. 

- getAll()
- getById(id)
- create(data)
- update(id, data)
- delete(id)

## TermekController

Ez kezeli a HTTP logikát. A controller a modelt hívja, nem SQL-t ír.

- request feldolgozás
- response visszaküldés
- hibakezelés

Például: 

- getAllTermek
- getTermekById
- createTermek
- updateTermek
- deleteTermek

## Végpontok (REST API)

GET    /termek           -> összes termék
GET    /termek/:id       -> egy termék
POST   /termek           -> új termék
PUT    /termek/:id       -> módosítás
DELETE /termek/:id       -> törlés


### Mappalogika: 

/project
  /models
    TermekModel.js
  /controllers
    TermekController.js
  /routes
    termekRoutes.js
  /config
    db.js
  app.js


# Telepítés

``` bash
npm init -y
npm install express mysql2 dotenv
```

## Alap struktúra telepítés után

/project
  app.js
  .env

## app.js

```javascript
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API működik");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Szerver fut a ${PORT} porton`);
});
```

## .env configurációs fájlj

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=webaruhaz

## Indítás

Terminálba: 

cd project
node app.js

Böngészőbe: http://localhost:3000