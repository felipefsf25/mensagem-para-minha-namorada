script. js
// 1. O que acontece quando a página carrega:
document.addEventListener('DOMContentLoaded', () => {
    // 2. Localizando os elementos HTML pelo seu 'id'
    const botaoIniciar = document.getElementById('iniciar-musica');
    const musicaFundo = document.getElementById('musica-fundo');
    const containerMensagem = document.querySelector('.mensagem-container');

    // 3. Adicionando um "ouvinte de evento" ao botão. 
    // A função dentro será executada QUANDO o botão for clicado.
    botaoIniciar.addEventListener('click', () => {
        
        // Tenta tocar a música
        musicaFundo.play()
            .then(() => {
                // SUCESSO: A música começou a tocar
                console.log("Música iniciada com sucesso!");
                
                // ESCONDE o botão e o mostra a mensagem completa
                botaoIniciar.style.display = 'none'; 
                
                // Opcional: Adiciona uma classe para animar o conteúdo se desejar.
                containerMensagem.classList.add('mensagem-ativa');

            })
            .catch(error => {
                // ERRO: O navegador bloqueou por algum motivo ou o arquivo está incorreto
                console.error("Erro ao tentar tocar a música:", error);
                
                // Opcional: Se der erro, o botão permanece e você pode dar um feedback.
                alert("Ocorreu um erro ao tentar tocar a música. Verifique o arquivo.");
            });
    });
});
