// Função para adicionar um novo expert
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obter valores do formulário
            const nome = document.getElementById('txtName').value.trim();
            const grupo = document.getElementById('sltGroup').value.trim();
            const data = new Date().toLocaleString('pt-PT'); // Data atual
            const cidade = document.getElementById('txtCity').value.trim();
            
            // Validar campos obrigatórios
            if (!nome || !grupo) {
                alert('Por favor, preenche todos os campos obrigatórios!');
                return;
            }
            
            // Obter experts existentes do localStorage
            let experts = JSON.parse(localStorage.getItem('experts')) || [];
            
            // Criar novo expert
            const novoExpert = {
                id: Date.now(),
                nome: nome,
                grupo: grupo,
                data: data,
                cidade: cidade
            };
            
            // Adicionar o novo expert à lista
            experts.push(novoExpert);
            
            // Guardar no localStorage
            localStorage.setItem('experts', JSON.stringify(experts));
            
            // Mostrar mensagem de sucesso
            alert(`Expert "${nome}" foi adicionado com sucesso!`);
            
            // Redirecionar para a página de experts
            window.location.href = 'experts.html';
        });
    }
});