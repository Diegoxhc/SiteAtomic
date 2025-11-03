require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db/database');
const { enviarEmail } = require('./services/email');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota para receber inscrições
app.post('/api/inscricao', async (req, res) => {
    const { nome, email, telefone, experiencia, mensagem } = req.body;

    // Validação básica
    if (!nome || !email || !telefone || !experiencia) {
        return res.status(400).json({ erro: 'Todos os campos obrigatórios devem ser preenchidos' });
    }

    try {
        // Inserir no banco de dados
        const sql = `INSERT INTO inscricoes (nome, email, telefone, experiencia, mensagem) 
                    VALUES (?, ?, ?, ?, ?)`;
        
        db.run(sql, [nome, email, telefone, experiencia, mensagem], async function(err) {
            if (err) {
                console.error('Erro ao salvar inscrição:', err);
                return res.status(500).json({ erro: 'Erro ao processar inscrição' });
            }

            // Enviar email
            const emailEnviado = await enviarEmail({ nome, email, telefone, experiencia, mensagem });
            
            if (!emailEnviado) {
                console.warn('Inscrição salva, mas houve erro ao enviar email');
            }

            res.status(201).json({ 
                mensagem: 'Inscrição realizada com sucesso!',
                id: this.lastID 
            });
        });
    } catch (error) {
        console.error('Erro no servidor:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});