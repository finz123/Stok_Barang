import db from "../config/db.js";

export const getAllItems = (callback) => {
  db.query("SELECT * FROM items", callback);
};

export const addItem = (data, callback) => {
  db.query("INSERT INTO items SET ?", data, callback);
};
