const nodemailer = require('nodemailer');

// ⚠️ Remplace par tes vraies infos Gmail ou un compte de test SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'votre.email@gmail.com',
    pass: 'votre_mot_de_passe_app' // mot de passe d’application (voir remarque)
  }
});

const mailOptions = {
  from: 'votre.email@gmail.com',
  to: 'votre.email@gmail.com', // pour tester sur toi-même
  subject: 'Node.js Test Email',
  text: 'Ce message est envoyé depuis Node.js avec Nodemailer.'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log(error);
  }
  console.log('Email envoyé : ' + info.response);
});
