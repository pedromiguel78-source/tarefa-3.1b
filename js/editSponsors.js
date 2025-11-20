document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formEditarSponsor');
    
    if (!form) {
        console.error('Formulário não encontrado!');
        return;
    }
    
    // Recuperar dados do sessionStorage
    const dadosStr = sessionStorage.getItem('editarRegisto');
    let nomeOriginal = null;
    
    if (dadosStr) {
        try {
            const dados = JSON.parse(dadosStr);
            nomeOriginal = dados.nome;
            
            // Preencher o formulário
            document.getElementById('txtName').value = dados.nome || '';
            document.getElementById('sltAnimal').value = dados.animal || '';
            document.getElementById('txtData').value = dados.data || '';
        } catch (e) {
            console.error('Erro ao fazer parse:', e);
        }
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nomeNovo = document.getElementById('txtName').value.trim();
        const animalNovo = document.getElementById('sltAnimal').value.trim();
        const dataNova = document.getElementById('txtData').value.trim();
        const cidadeNova = document.getElementById('txtCidade').value.trim();
        
        if (!nomeNovo || !animalNovo || !dataNova) {
            alert('Por favor, preenche todos os campos obrigatórios!');
            return;
        }
        
        // Guardar no localStorage para manter histórico
        let sponsors = JSON.parse(localStorage.getItem('sponsors')) || [];
        
        // Se é edição (tem nomeOriginal), atualizar
        if (nomeOriginal) {
            const index = sponsors.findIndex(s => s.nome === nomeOriginal);
            if (index !== -1) {
                sponsors[index] = {
                    id: sponsors[index].id,
                    nome: nomeNovo,
                    animal: animalNovo,
                    data: dataNova,
                    cidade: cidadeNova
                };
            } else {
                // Se não encontra, adiciona como novo
                sponsors.push({
                    id: Date.now(),
                    nome: nomeNovo,
                    animal: animalNovo,
                    data: dataNova,
                    cidade: cidadeNova
                });
            }
        } else {
            // Se não tem nomeOriginal, é novo
            sponsors.push({
                id: Date.now(),
                nome: nomeNovo,
                animal: animalNovo,
                data: dataNova,
                cidade: cidadeNova
            });
        }
        
        localStorage.setItem('sponsors', JSON.stringify(sponsors));
        console.log('Sponsors guardados no localStorage:', sponsors);
        
        alert('Patrocinador atualizado com sucesso!');
        sessionStorage.removeItem('editarRegisto');
        
        window.location.href = 'sponsors.html';
    });
});