const crypto = require('crypto');
const express = require('express');

const app = express();

const DOMAIN = '47.LOCAL';
const NT_HASH = '4dbe14c0419a5f6227cefe3f005c26a2'; // LE serveur ne connaît que le NT hash

const USERNAME = 'Administrator';

const NTLMV2_KEY = crypto
    .createHmac('md5', Buffer.from(NT_HASH, 'hex'))
    .update(USERNAME.toUpperCase() + DOMAIN, 'utf16le')
    .digest('hex');


let challenge; 
app.use(express.json());

app.get('/status', (req, res) => {
    res.send('200 OK');
});

// Endpoint pour la négociation NTLMv2
app.post('/negociate', (req, res) => {
    const data = req.body; 
    challenge = crypto.randomBytes(8).toString('hex'); // Une fois la négociation demandé, le serveur lance la génération du challenge
    return res.json({ challenge }); // et on retourne le challenge au client pour qu'il puisse générer la réponse NTLMv2
});

// Endpoint pour l'authentification NTLMv2
app.post('/authenticate', (req, res) => {
    const data = req.body;  
    

});


function netLogon() {
    // Implémentation de la fonction netLogon pour gérer l'authentification NTLMv2
    // Cette fonction devrait inclure la logique nécessaire pour interagir avec le service NetLogon
    // et effectuer les étapes d'authentification NTLMv2.

    // retunr boolean indicating success or failure of the authentication process
}


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});