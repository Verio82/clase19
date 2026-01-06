const express = require('express');
const PORT = 3000;
const app = express();
app.use(express.json());

//Ejercicio 3 Middleware de registro
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
let users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
];

//Ejercicio 5 Autenticacion basica con Middleware personalizado

const authenticate = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (authHeader === '12345') {
        next();
    } else {
        res.status(401).json({ message: 'No autorizado' });
    }
};

app.use('/api/users', authenticate);

//Ejercicio 6 Validacion de datos con Middleware personalizado

const validateUserData = (req, res, next) => {
    const { name } = req.body;
    if (name && typeof name === 'string' && name.trim() !== '') {
        next();
    } else {
        res.status(400).json({ message: 'Nombre inválido' });
    }
};
app.post('/api/users', validateUserData, (req, res, next) => {
    next();
});
app.put('/api/users/:id', validateUserData, (req, res, next) => {
    next();
});



//Ejercicio 1
//GET ruta API MEssage
app.get('/api/message', (req, res) => {
    res.json({ message: 'API funcionando correctamente' });
});


//Ejercicio 2
//GET 
app.get('/api/users', (req, res) => {
    res.json(users);
});

//POST
app.post('/api/users', (req, res) => {
    const { id, name } = req.body;
    const newUser = { id: users.length + 1, name };

    users.push(newUser);
    res.status(201).json(newUser);
});

//PUT
app.put('/api/users/:id', (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    const user = users.find(u => u.id === parseInt(id));
    if (!user) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    user.name = name;
    res.json(user);
});

//DELETE
app.delete('/api/users/:id', (req, res) => {
    const { id } = req.params;
    users = users.filter(u => u.id !== parseInt(id));
    res.json({ message: 'Usuario eliminado correctamente' });
});



//Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});