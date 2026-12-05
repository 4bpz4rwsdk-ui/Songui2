<<<<<<< HEAD
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('.'));
const friends = ["Alice", "Bob", "Charlie"];

app.get('/api/friends', (req, res) => {
    res.json(friends);
});

app.post('/api/friends', (req, res) => {
    const { friendId } = req.body;
    friends.push(friendId);
    console.log("Ami ajouté :", friendId);
    res.send({ status: "Ami ajouté" });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
=======
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('.'));
const friends = ["Alice", "Bob", "Charlie"];

app.get('/api/friends', (req, res) => {
    res.json(friends);
});

app.post('/api/friends', (req, res) => {
    const { friendId } = req.body;
    friends.push(friendId);
    console.log("Ami ajouté :", friendId);
    res.send({ status: "Ami ajouté" });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
>>>>>>> c3ffaeb (update register)
