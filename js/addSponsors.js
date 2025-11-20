// Função para adicionar um novo sponsor
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obter valores do formulário
            const nome = document.getElementById('txtName').value.trim();
            const animal = document.getElementById('sltGroup').value.trim();
            const data = new Date().toLocaleString('pt-PT'); // Data atual
            const cidade = document.getElementById('txtCity').value.trim();
            
            // Validar campos obrigatórios
            if (!nome || !animal) {
                alert('Por favor, preenche todos os campos obrigatórios!');
                return;
            }
            
            // Obter sponsors existentes do localStorage
            let sponsors = JSON.parse(localStorage.getItem('sponsors')) || [];
            
            // Criar novo sponsor
            const novoSponsor = {
                id: Date.now(),
                nome: nome,
                animal: animal,
                data: data,
                cidade: cidade
            };
            
            // Adicionar o novo sponsor à lista
            sponsors.push(novoSponsor);
            
            // Guardar no localStorage
            localStorage.setItem('sponsors', JSON.stringify(sponsors));
            
            // Mostrar mensagem de sucesso
            alert(`Sponsor "${nome}" foi adicionado com sucesso!`);
            
            // Redirecionar para a página de sponsors
            window.location.href = 'sponsors.html';
        });
    }
});