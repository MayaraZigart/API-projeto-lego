
require('dotenv').config();

const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 3000;

const client = new MongoClient(MONGO_URI);
const legos = client.db('lego').collection('conjuntos');

// POST - Cadastrar LEGO
app.post('/legos', async (req, res) => {
    try {
        const novoLego = await legos.insertOne(req.body);
        res.status(201).json(novoLego);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

// GET - Listar todos os LEGOs
app.get('/legos', async (req, res) => {
    try {
        const listaLegos = await legos.find().toArray();
        res.status(200).json(listaLegos);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

// GET - Buscar LEGO por ID
app.get('/legos/:id', async (req, res) => {
    try {
        const lego = await legos.findOne({
            _id: new ObjectId(req.params.id)
        });

        res.status(200).json(lego);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

// PUT - Alterar LEGO
app.put('/legos/:id', async (req, res) => {
    try {
        const resultado = await legos.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );

        res.status(200).json(resultado);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

// DELETE - Excluir LEGO
app.delete('/legos/:id', async (req, res) => {
    try {
        const resultado = await legos.deleteOne({
            _id: new ObjectId(req.params.id)
        });

        res.status(200).json(resultado);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

// Conectar ao MongoDB
client.connect()
    .then(() => {
        console.log('CONECTADO AO MONGODB');

        app.listen(PORT, () => {
            console.log(`API RODANDO NA PORTA ${PORT}`);
        });
    })
    .catch((erro) => {
        console.log('ERRO AO CONECTAR:', erro.message);
    });

