const nodemailer = require('nodemailer');


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});


async function enviarEmail(dados) {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
        subject: 'Nova Inscrição - Atomic Escalada',
        html: `
            <h2>Nova Inscrição Recebida!</h2>
            <p><strong>Nome:</strong> ${dados.nome}</p>
            <p><strong>Email:</strong> ${dados.email}</p>
            <p><strong>Telefone:</strong> ${dados.telefone}</p>
            <p><strong>Nível de Experiência:</strong> ${dados.experiencia}</p>
            ${dados.mensagem ? `<p><strong>Mensagem:</strong> ${dados.mensagem}</p>` : ''}
            <p><strong>Data:</strong> ${new Date().toLocaleString('pt-BR')}</p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Email enviado com sucesso');
        return true;
    } catch (error) {
        console.error('Erro ao enviar email:', error);
        return false;
    }
}

module.exports = { enviarEmail };