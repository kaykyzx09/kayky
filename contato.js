document.getElementById("formContato").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Mensagem enviada com sucesso!");
});
// Função para validar o formulário de contato
document.getElementById('formContato').addEventListener('submit', function(event) {
    event.preventDefault();  // Evita o envio padrão do formulário

    // Limpar mensagens anteriores
    document.getElementById('msgSucesso').style.display = 'none';
    document.getElementById('msgErro').style.display = 'none';

    // Obter os valores dos campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validar campos
    if (!nome || !email || !mensagem) {
        document.getElementById('msgErro').textContent = 'Por favor, preencha todos os campos.';
        document.getElementById('msgErro').style.display = 'block';
        return;
    }

    // Validação de e-mail
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
        document.getElementById('msgErro').textContent = 'Por favor, insira um e-mail válido.';
        document.getElementById('msgErro').style.display = 'block';
        return;
    }

    // Simulando o envio da mensagem (poderia ser uma requisição AJAX)
    setTimeout(function() {
        // Simula o sucesso no envio
        document.getElementById('msgSucesso').style.display = 'block';
        
        // Limpa o formulário
        document.getElementById('formContato').reset();
    }, 1000); // Simula o tempo de envio (1 segundo)
});
