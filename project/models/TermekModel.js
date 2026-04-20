const db = require("../config/db");

const getAll = (callback) => {
  const sql = "SELECT * FROM termek";

  db.query(sql, (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  });
};

const getById = (id, callback) => {
  const sql = "SELECT * FROM termek WHERE id = ?";

  db.query(sql, [id], (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results[0]);
  });
};

const create = (data, callback) => {
  const sql = `
    INSERT INTO termek (nev, ar, leiras, keszlet)
    VALUES (?, ?, ?, ?)
  `;

  const values = [
    data.nev,
    data.ar,
    data.leiras,
    data.keszlet,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result);
  });
};

const update = (id, data, callback) => {
  const sql = `
    UPDATE termek
    SET nev = ?, ar = ?, leiras = ?, keszlet = ?
    WHERE id = ?
  `;

  const values = [
    data.nev,
    data.ar,
    data.leiras,
    data.keszlet,
    id,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result);
  });
};

const remove = (id, callback) => {
  const sql = "DELETE FROM termek WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result);
  });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};