const generatePassword = require('generate-password');

// Fonction de génération
const password = generatePassword.generate({
  length: 10,
  numbers: true
});

console.log("Mot de passe généré :", password);
