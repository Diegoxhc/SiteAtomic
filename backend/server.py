from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Configuração do banco de dados
DB_PATH = 'inscricoes.db'

def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS inscricoes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL,
            telefone TEXT NOT NULL,
            experiencia TEXT NOT NULL,
            mensagem TEXT,
            data_inscricao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def enviar_email(dados):
    msg = MIMEMultipart()
    msg['From'] = 'seu-email@gmail.com'  # Substitua pelo seu email
    msg['To'] = 'diego.dirschnabel@alunos.sc.senac.br'
    msg['Subject'] = 'Nova Inscrição - Atomic Escalada'

    body = f"""
    <h2>Nova Inscrição Recebida!</h2>
    <p><strong>Nome:</strong> {dados['nome']}</p>
    <p><strong>Email:</strong> {dados['email']}</p>
    <p><strong>Telefone:</strong> {dados['telefone']}</p>
    <p><strong>Nível de Experiência:</strong> {dados['experiencia']}</p>
    <p><strong>Mensagem:</strong> {dados.get('mensagem', 'Não informada')}</p>
    <p><strong>Data:</strong> {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}</p>
    """

    msg.attach(MIMEText(body, 'html'))

    try:
        server = smtplib.SMTP('smtp.gmail.com', 587)
        server.starttls()
        server.login('seu-email@gmail.com', 'sua-senha-de-app')  # Use uma senha de app do Gmail
        server.send_message(msg)
        server.quit()
        return True
    except Exception as e:
        print(f"Erro ao enviar email: {e}")
        return False

@app.route('/api/inscricao', methods=['POST'])
def inscricao():
    dados = request.json
    
    # Validação básica
    campos_required = ['nome', 'email', 'telefone', 'experiencia']
    if not all(campo in dados for campo in campos_required):
        return jsonify({'erro': 'Todos os campos obrigatórios devem ser preenchidos'}), 400

    try:
        # Salvar no banco
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute('''
            INSERT INTO inscricoes (nome, email, telefone, experiencia, mensagem)
            VALUES (?, ?, ?, ?, ?)
        ''', (dados['nome'], dados['email'], dados['telefone'], 
              dados['experiencia'], dados.get('mensagem', '')))
        
        inscricao_id = c.lastrowid
        conn.commit()
        conn.close()

        # Enviar email
        enviar_email(dados)

        return jsonify({
            'mensagem': 'Inscrição realizada com sucesso!',
            'id': inscricao_id
        }), 201

    except Exception as e:
        print(f"Erro: {e}")
        return jsonify({'erro': 'Erro interno do servidor'}), 500

if __name__ == '__main__':
    init_db()
    app.run(port=3000, debug=True)