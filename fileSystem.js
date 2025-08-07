const fs = require('fs');

// Écrire dans welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Node');

// Lire depuis hello.txt
fs.readFile('welcome.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data); // Affiche "Hello Node"
});