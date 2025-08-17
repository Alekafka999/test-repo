// Smooth scrolling para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Formulário de contato
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    
    // Aqui você pode integrar com um serviço de email ou backend
    alert(`Obrigado ${name}! Sua mensagem foi enviada. Entraremos em contato em breve.`);
    
    // Limpar formulário
    this.reset();
});

// Animação ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animação aos elementos
document.querySelectorAll('.product-card, .section-image').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Configurações personalizáveis (facilita a venda para diferentes clientes)
const CONFIG = {
    company: {
        name: "SuaEmpresa",
        phone: "5511999999999",
        email: "contato@suaempresa.com",
        whatsappMessage: "Olá! Gostaria de saber mais sobre seus serviços."
    },
    colors: {
        primary: "#4CAF50",
        secondary: "#45a049"
    }
};

// Função para personalizar a página (facilita customização para clientes)
function customizePage(config) {
    // Atualizar nome da empresa
    document.querySelector('.nav-brand h2').textContent = config.company.name;
    
    // Atualizar informações de contato
    document.querySelector('.contact-item span').textContent = config.company.phone;
    document.querySelectorAll('.contact-item span')[1].textContent = config.company.email;
    
    // Atualizar link do WhatsApp
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    whatsappBtn.href = `https://wa.me/${config.company.phone}?text=${encodeURIComponent(config.company.whatsappMessage)}`;
    
    // Aplicar cores personalizadas
    document.documentElement.style.setProperty('--primary-color', config.colors.primary);
    document.documentElement.style.setProperty('--secondary-color', config.colors.secondary);
}

// Aplicar configurações padrão
customizePage(CONFIG);