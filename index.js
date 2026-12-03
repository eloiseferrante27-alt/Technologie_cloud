const express = require("express");
const app = express();
const port = process.env.PORT || 3000; // Azure fournit le port via PORT

app.get("/", (req, res) => res.send("Bonjour depuis Azure ! Version 1"));

app.listen(port, () => console.log(`App lancée sur le port ${port}`));