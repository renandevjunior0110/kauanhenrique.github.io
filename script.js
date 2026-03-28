// ===== SCRIPT.JS - INTERATIVIDADE EXTREMA =====

document.addEventListener('DOMContentLoaded', () => {
    
    // ===== 1. HEADER SCROLL EFFECT =====
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // ===== 2. SMOOTH SCROLL COM OFFSET =====
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 90;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Destaque temporário
                target.style.transition = 'all 0.3s';
                target.style.boxShadow = '0 0 0 3px #0077ff';
                setTimeout(() => {
                    target.style.boxShadow = '';
                }, 800);
            }
        });
    });
    
    // ===== 3. ANIMAÇÃO DE ENTRADA COM INTERSECTION OBSERVER =====
    const animatedElements = document.querySelectorAll('.personalizado, .emagrecimento, .acompanhamento, .hipertrofia, .planos > div, .passoapasso > div, #sobre');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.15 });
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        fadeObserver.observe(el);
    });
    
    // ===== 4. EFEITO DE DIGITAÇÃO NO TÍTULO =====
    const title = document.querySelector('.topo h1');
    if (title && !title.hasAttribute('data-typed')) {
        const originalText = title.innerText;
        title.innerText = '';
        title.setAttribute('data-typed', 'true');
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                title.innerText += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 40);
            }
        }
        typeWriter();
    }
    
    // ===== 5. MENU ATIVO POR SCROLL =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 120;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    });
    
    // ===== 6. SERVIÇOS TABS INTERATIVAS =====
    const serviceLinks = document.querySelectorAll('#serviços nav ul li a');
    const serviceDivs = document.querySelectorAll('.personalizado, .emagrecimento, .acompanhamento, .hipertrofia');
    
    function showService(targetId) {
        serviceDivs.forEach(div => {
            if (div.id === targetId) {
                div.style.display = 'flex';
                div.style.opacity = '0';
                div.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    div.style.opacity = '1';
                    div.style.transform = 'translateY(0)';
                }, 50);
            } else {
                div.style.display = 'none';
            }
        });
    }
    
    // Mostrar apenas o primeiro serviço inicialmente
    if (serviceDivs.length > 0) {
        serviceDivs.forEach((div, index) => {
            if (index !== 0) div.style.display = 'none';
        });
    }
    
    serviceLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            serviceLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            showService(targetId);
        });
    });
    
    // ===== 7. CARDS DE PLANOS COM EFEITO 3D =====
    const planCards = document.querySelectorAll('.planos > div');
    planCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
        
        card.addEventListener('click', () => {
            planCards.forEach(c => {
                c.style.border = '1px solid rgba(0, 119, 255, 0.3)';
                c.style.boxShadow = 'none';
            });
            card.style.border = '2px solid #0077ff';
            card.style.boxShadow = '0 0 30px rgba(0, 119, 255, 0.4)';
            
            // Scroll para passo a passo
            setTimeout(() => {
                const passoSection = document.querySelector('#passoApasso');
                if (passoSection) {
                    passoSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);
        });
    });
    
    // ===== 8. WHATSAPP FLOAT COM TOOLTIP =====
    const whatsapp = document.querySelector('.whatsapp-float');
    if (whatsapp) {
        whatsapp.setAttribute('title', 'Fale direto com Kauan! 💪');
        
        let tooltip = document.createElement('span');
        tooltip.textContent = 'Fale comigo!';
        tooltip.style.cssText = `
            position: absolute;
            right: 70px;
            background: #0077ff;
            color: white;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 12px;
            white-space: nowrap;
            opacity: 0;
            transition: opacity 0.3s;
            pointer-events: none;
        `;
        whatsapp.style.position = 'relative';
        whatsapp.appendChild(tooltip);
        
        whatsapp.addEventListener('mouseenter', () => {
            tooltip.style.opacity = '1';
        });
        whatsapp.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });
    }
    
    // ===== 9. PARTÍCULAS ANIMADAS (OPCIONAL) =====
    function createParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        document.body.appendChild(particlesContainer);
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(0, 119, 255, 0.3);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: floatParticle ${5 + Math.random() * 10}s linear infinite;
                opacity: ${0.2 + Math.random() * 0.5};
            `;
            particlesContainer.appendChild(particle);
        }
    }
    
    const styleParticles = document.createElement('style');
    styleParticles.textContent = `
        @keyframes floatParticle {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 0.5;
            }
            90% {
                opacity: 0.5;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(styleParticles);
    createParticles();
    
    // ===== 10. PARALLAX SUAVE =====
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const sobreSection = document.querySelector('#sobre');
        if (sobreSection && sobreSection.getBoundingClientRect().top < window.innerHeight) {
            sobreSection.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
    
    // ===== 11. RIPPLE EFFECT NOS BOTÕES =====
    const buttons = document.querySelectorAll('button, .btn, .redes-sociais a');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                width: 100px;
                height: 100px;
                margin-top: -50px;
                margin-left: -50px;
                transform: scale(0);
                animation: rippleAnim 0.6s linear;
                pointer-events: none;
            `;
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    const rippleKeyframes = document.createElement('style');
    rippleKeyframes.textContent = `
        @keyframes rippleAnim {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleKeyframes);
    
    // ===== 12. ANIMAÇÃO DE CARREGAMENTO =====
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s';
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // ===== 13. COPYRIGHT AUTOMÁTICO =====
    const footerContainer = document.querySelector('.footer-container');
    if (footerContainer && !document.querySelector('.copyright')) {
        const copyright = document.createElement('p');
        copyright.className = 'copyright';
        copyright.style.marginTop = '2rem';
        copyright.style.fontSize = '0.8rem';
        copyright.style.opacity = '0.6';
        copyright.innerHTML = `© ${new Date().getFullYear()} Kauan Henrique - Personal Trainer. Todos os direitos reservados.`;
        footerContainer.appendChild(copyright);
    }
    
    console.log('🚀 Site ultra-moderno carregado com sucesso!');
});