// Espera o documento carregar antes de rodar o script
document.addEventListener('DOMContentLoaded', function() {
 
 // Pega o botão pelo ID
 const botao = document.getElementById('meu-botao');
 
 // Efeito de typing no título
 const titulo = document.querySelector('header h1');
 const textoOriginal = titulo.textContent;
 titulo.textContent = '';
 let indice = 0;
 
 function digitarTexto() {
   if (indice < textoOriginal.length) {
     titulo.textContent += textoOriginal.charAt(indice);
     indice++;
     setTimeout(digitarTexto, 100);
   }
 }
 
 digitarTexto();
 
 // Adiciona animação aos números
 const numeros = document.querySelectorAll('.numero');
 numeros.forEach(num => {
   const valorFinal = parseInt(num.textContent);
   let valorAtual = 0;
   const incremento = valorFinal / 50;
   
   const animarNumero = setInterval(() => {
     valorAtual += incremento;
     if (valorAtual >= valorFinal) {
       num.textContent = valorFinal;
       clearInterval(animarNumero);
     } else {
       num.textContent = Math.floor(valorAtual);
     }
   }, 30);
 });
 
 // Adiciona um "ouvinte" de clique com efeito especial
 botao.addEventListener('click', function() {
   // Cria efeito de confete
   criarConfete();
   
   // Alerta estilizado
   setTimeout(() => {
     alert('🎉 Obrigado por visitar! A jornada em IA está apenas começando! 🚀');
   }, 500);
 });
 
 function criarConfete() {
   const cores = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe'];
   for (let i = 0; i < 50; i++) {
     const confete = document.createElement('div');
     confete.style.position = 'fixed';
     confete.style.width = '10px';
     confete.style.height = '10px';
     confete.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
     confete.style.left = Math.random() * 100 + '%';
     confete.style.top = '-10px';
     confete.style.borderRadius = '50%';
     confete.style.pointerEvents = 'none';
     confete.style.zIndex = '9999';
     document.body.appendChild(confete);
     
     const animacao = confete.animate([
       { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
       { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
     ], {
       duration: Math.random() * 2000 + 1500,
       easing: 'cubic-bezier(0.5, 0, 0.5, 1)'
     });
     
     animacao.onfinish = () => confete.remove();
   }
 }
 
 // Efeito parallax suave no scroll
 window.addEventListener('scroll', () => {
   const scrolled = window.pageYOffset;
   const parallax = document.querySelector('header');
   const velocidade = scrolled * 0.5;
   parallax.style.transform = `translateY(${velocidade}px)`;
 });
 
 // Animação de entrada para seções quando aparecem na tela
 const observer = new IntersectionObserver((entries) => {
   entries.forEach(entry => {
     if (entry.isIntersecting) {
       entry.target.style.animation = 'slideIn 0.8s ease-out forwards';
       observer.unobserve(entry.target);
     }
   });
 }, { threshold: 0.1 });
 
 document.querySelectorAll('section').forEach(sec => observer.observe(sec));
});

