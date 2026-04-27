document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica do Visitante (Limpa e pergunta de novo para testar)
    const infoVisitante = document.getElementById('visitante-info');
    
    // REMOVA ESTA LINHA ABAIXO DEPOIS QUE TESTAR:
    localStorage.removeItem('nomeUsuario'); 

    let nomeUsuario = localStorage.getItem('nomeUsuario');

    if (!nomeUsuario) {
        nomeUsuario = prompt("Bem-vindo ao meu portfólio! Como você se chama?");
        if (nomeUsuario && nomeUsuario.trim() !== "") {
            localStorage.setItem('nomeUsuario', nomeUsuario);
        } else {
            nomeUsuario = "Visitante";
        }
    }

    const hora = new Date().getHours();
    let saudacao = (hora >= 5 && hora < 12) ? "Bom dia" : (hora >= 12 && hora < 18) ? "Boa tarde" : "Boa noite";
    infoVisitante.innerText = `${saudacao}, ${nomeUsuario}!`;

    // 2. Efeito de Digitação
    const text = "Estudante de Programação Full Stack.";
    const typingText = document.getElementById('typing-text');
    let index = 0;
    
    function type() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }
    type();
});

// ScrollReveal e Back to Top mantidos
ScrollReveal().reveal('.reveal', { distance: '50px', duration: 1000, easing: 'ease-in-out', origin: 'bottom' });
const btn = document.getElementById('backToTop');
window.onscroll = () => { btn.style.display = (window.pageYOffset > 300) ? 'block' : 'none'; };
btn.onclick = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); };