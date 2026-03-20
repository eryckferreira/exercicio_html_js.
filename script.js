const formulario = document.getElementById('meuFormulario');
    const mensagem = document.getElementById('mensagem');

    formulario.addEventListener('submit', function(event) {
      event.preventDefault(); // impede o envio padrão

      const valorA = parseFloat(document.getElementById('campoA').value);
      const valorB = parseFloat(document.getElementById('campoB').value);

      if (valorB > valorA) {
        mensagem.textContent = "Formulário válido! O número B é maior que o número A.";
        mensagem.className = "mensagem positivo";
      } else {
        mensagem.textContent = "Formulário inválido! O número B deve ser maior que o número A.";
        mensagem.className = "mensagem negativo";
      }
    });