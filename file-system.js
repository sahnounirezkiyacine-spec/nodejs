const fs = require("fs");

// 1️⃣ Créer le fichier welcome.txt
fs.writeFileSync("welcome.txt", "Hello Node");

// 2️⃣ Lire le fichier welcome.txt
fs.readFile("welcome.txt", "utf8", (err, data) => {
    if (err) {
        console.error(err);
    } else {
        console.log(data);
    }
});