
document.addEventListener('DOMContentLoaded', function() {
    
  
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
       
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
    
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
    
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    
    document.querySelectorAll('.feature, .testimonial, .gallery-item, .icon-item').forEach(el => {
        observer.observe(el);
    });
    
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                openLightbox(img.src, img.alt);
            }
        });
    });
    
    
    function openLightbox(src, alt) {
        
        const existingLightbox = document.querySelector('.lightbox');
        if (existingLightbox) {
            existingLightbox.remove();
        }
        
        
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${src}" alt="${alt}">
                <div class="lightbox-caption">${alt}</div>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });
    }
    
    function closeLightbox() {
        const lightbox = document.querySelector('.lightbox');
        if (lightbox) {
            lightbox.remove();
            document.body.style.overflow = '';
        }
    }
    
    
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    
    const whatsappButtons = document.querySelectorAll('.cta-button.whatsapp');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const message = encodeURIComponent('Olá! Gostaria de saber mais sobre a Atomic Escalada. Podem me ajudar?');
            const phone = '5547984811370';
            const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
            window.open(whatsappUrl, '_blank');
        });
    });
    
    
    const inscricaoButtons = document.querySelectorAll('.cta-button.secondary, .cta-button.primary');
    
    inscricaoButtons.forEach(button => {
        if (!button.classList.contains('whatsapp')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                showInscricaoModal();
            });
        }
    });
    
    function showInscricaoModal() {
        
        const existingModal = document.querySelector('.inscricao-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        
        const modal = document.createElement('div');
        modal.className = 'inscricao-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <div class="modal-header">
                    <h3>🧗‍♂️ Inscreva-se na Atomic Escalada</h3>
                </div>
                <form class="inscricao-form" id="inscricaoForm">
                    <div class="form-group">
                        <label for="nome">Nome Completo</label>
                        <input type="text" id="nome" name="nome" required>
                    </div>
                    <div class="form-group">
                        <label for="email">E-mail</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="telefone">Telefone</label>
                        <input type="tel" id="telefone" name="telefone" required pattern="[0-9]{10,11}">
                        <small>Digite apenas números, DDD + número</small>
                    </div>
                    <div class="form-group">
                        <label for="experiencia">Nível de Experiência</label>
                        <select id="experiencia" name="experiencia" required>
                            <option value="">Selecione...</option>
                            <option value="Iniciante">Iniciante</option>
                            <option value="Intermediário">Intermediário</option>
                            <option value="Avançado">Avançado</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="mensagem">Mensagem (opcional)</label>
                        <textarea id="mensagem" name="mensagem" rows="3"></textarea>
                    </div>
                    <button type="submit" class="cta-button">Enviar Inscrição</button>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
       
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.addEventListener('click', closeInscricaoModal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeInscricaoModal();
            }
        });
        
        
        const form = modal.querySelector('.inscricao-form');
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            await processInscricao(this, e);
        });
    }
    
    function closeInscricaoModal() {
        const modal = document.querySelector('.inscricao-modal');
        if (modal) {
            modal.remove();
            document.body.style.overflow = '';
        }
    }
    
    async function processInscricao(form, e) {
        const modalContent = form.parentElement;
        const formData = new FormData(form);
        
        
        const submitButton = form.querySelector('button[type="submit"]');
        if (submitButton) submitButton.disabled = true;

        try {
            
            e.preventDefault();

            
            const inscricao = {
                id: Date.now(), 
                nome: formData.get('nome'),
                email: formData.get('email'),
                telefone: formData.get('telefone'),
                experiencia: formData.get('experiencia'),
                data: new Date().toLocaleString('pt-BR')
            };

            
            let inscricoes = [];
            try {
                inscricoes = JSON.parse(localStorage.getItem('inscricoes') || '[]');
            } catch (e) {
                console.error('Erro ao ler inscrições:', e);
                inscricoes = [];
            }

           
            inscricoes.push(inscricao);

           
            localStorage.setItem('inscricoes', JSON.stringify(inscricoes));
            
            modalContent.innerHTML = `
                <span class="modal-close">&times;</span>
                <div class="success-message">
                    <h3>🎉 Inscrição Salva com Sucesso!</h3>
                    <p>Obrigado pelo seu interesse, <strong>${formData.get('nome')}</strong>!</p>
                    <p>Seus dados foram registrados:</p>
                    <ul style="list-style: none; padding: 0;">
                        <li>📧 Email: <strong>${formData.get('email')}</strong></li>
                        <li>📱 Telefone: <strong>${formData.get('telefone')}</strong></li>
                        <li>🎯 Nível: <strong>${formData.get('experiencia')}</strong></li>
                    </ul>
                    <p>Prepare-se para viver a aventura da escalada! 🧗‍♀️</p>
                    <button class="cta-button" onclick="closeInscricaoModal()">Fechar</button>
                </div>
            `;
        } catch (error) {
            console.error('Erro:', error);
            modalContent.innerHTML = `
                <span class="modal-close">&times;</span>
                <div class="error-message">
                    <h3>❌ Ops! Algo deu errado</h3>
                    <p>Desculpe, não foi possível processar sua inscrição.</p>
                    <p>Por favor, tente novamente ou entre em contato pelo WhatsApp.</p>
                    <div class="error-buttons">
                        <button class="cta-button" onclick="showInscricaoModal()">Tentar Novamente</button>
                        <a href="https://wa.me/5547984811370" target="_blank" class="cta-button whatsapp">Contato WhatsApp</a>
                    </div>
                </div>
            `;
        }
        
        const newCloseBtn = modalContent.querySelector('.modal-close');
        newCloseBtn.addEventListener('click', closeInscricaoModal);
        
        if (!modalContent.querySelector('.error-message')) {
            setTimeout(() => {
                closeInscricaoModal();
            }, 5000);
        }
    }
    
    
    function updateVisitorCounter() {
        const counter = document.querySelector('.visitor-counter');
        if (counter) {
            const count = Math.floor(Math.random() * 50) + 150;
            counter.textContent = `${count} pessoas visitaram hoje`;
        }
    }
    
    
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
    });
    
    
    let startTime = Date.now();
    
    window.addEventListener('beforeunload', function() {
        const timeSpent = Date.now() - startTime;
        console.log(`Tempo na página: ${Math.round(timeSpent / 1000)} segundos`);
    });
    
    
    console.log('🧗‍♂️ Atomic Escalada - Site carregado com sucesso!');
    updateVisitorCounter();
});


const additionalStyles = `
    <style>
        /* Header scrolled */
        .header.scrolled {
            background: rgba(44, 44, 44, 0.95);
            backdrop-filter: blur(15px);
        }
        
        /* Animações de entrada */
        .feature, .testimonial, .gallery-item, .icon-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .feature.animate-in, .testimonial.animate-in, 
        .gallery-item.animate-in, .icon-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Lightbox */
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        }
        
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
        }
        
        .lightbox-content img {
            width: 100%;
            height: auto;
            border-radius: 10px;
        }
        
        .lightbox-close {
            position: absolute;
            top: -40px;
            right: 0;
            color: white;
            font-size: 2rem;
            cursor: pointer;
            background: rgba(0, 0, 0, 0.5);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .lightbox-caption {
            color: white;
            text-align: center;
            margin-top: 1rem;
            font-size: 1.1rem;
        }
        
        /* Modal de inscrição */
        .inscricao-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: white;
            padding: 2rem;
            border-radius: 15px;
            max-width: 500px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        }
        
        .modal-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            font-size: 1.5rem;
            cursor: pointer;
            color: #666;
        }
        
        .modal-content h3 {
            color: #8B4513;
            margin-bottom: 1.5rem;
            text-align: center;
        }
        
        .form-group {
            margin-bottom: 1rem;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: #2C2C2C;
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 0.75rem;
            border: 2px solid #ddd;
            border-radius: 8px;
            font-size: 1rem;
            transition: border-color 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #FF6B35;
        }
        
        .success-message {
            text-align: center;
            padding: 2rem 0;
        }
        
        .success-message h3 {
            color: #FF6B35;
            margin-bottom: 1rem;
        }
        
        .success-message p,
        .error-message p {
            margin-bottom: 1rem;
            line-height: 1.6;
        }

        .error-message {
            text-align: center;
            padding: 2rem 0;
            color: #dc3545;
        }

        .error-message h3 {
            color: #dc3545;
            margin-bottom: 1rem;
        }

        .error-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 1.5rem;
        }

        .error-buttons .cta-button {
            margin: 0;
        }
        
        /* Ripple effect */
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        /* Fade in animation */
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        /* Imagens carregadas */
        img[loading="lazy"] {
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        img[loading="lazy"].loaded {
            opacity: 1;
        }
        
        /* Menu mobile ativo */
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    </style>
`;


document.head.insertAdjacentHTML('beforeend', additionalStyles);


window.showInscricaoModal = showInscricaoModal;
window.closeInscricaoModal = closeInscricaoModal;