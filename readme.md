# Backend készítése Webáruházhoz


A feladat egy Restfull alkalmazás elkészítése, amihez a frontend készen van. A backendet node.js-sel szeretném megírni, az MVC elvek szem előtt tartásával. Vezess végig lépésről lépésre a folyamaton, mintha egy kezdő programozónak magyaráznád. Szükség lesz egy adatbázis kapcsolati fájlra, egy TermekModell-re, ami közvetlenül az adatbázisból kérezi le az adatokat SQL segítségével, egy TermekContorller-re, ami a végpontok és a modell között teremti meg a kapcsolatot. Kell egy roote-kat tartalamazó fájl.

Node.js szervert Express keretrendszert használnuk. 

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