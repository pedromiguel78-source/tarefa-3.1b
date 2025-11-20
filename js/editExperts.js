document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formEditarExpert');
    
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
            document.getElementById('sltGrupo').value = dados.animal || '';
            document.getElementById('txtData').value = dados.data || '';
        } catch (e) {
            console.error('Erro ao fazer parse:', e);
        }
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nomeNovo = document.getElementById('txtName').value.trim();
        const grupoNovo = document.getElementById('sltGrupo').value.trim();
        const dataNova = document.getElementById('txtData').value.trim();
        const cidadeNova = document.getElementById('txtCidade').value.trim();
        
        if (!nomeNovo || !grupoNovo || !dataNova) {
            alert('Por favor, preenche todos os campos obrigatórios!');
            return;
        }
        
        // Guardar no localStorage para manter histórico
        let experts = JSON.parse(localStorage.getItem('experts')) || [];
        
        // Se é edição (tem nomeOriginal), atualizar
        if (nomeOriginal) {
            const index = experts.findIndex(e => e.nome === nomeOriginal);
            if (index !== -1) {
                experts[index] = {
                    id: experts[index].id,
                    nome: nomeNovo,
                    grupo: grupoNovo,
                    data: dataNova,
                    cidade: cidadeNova
                };
            } else {
                // Se não encontra, adiciona como novo
                experts.push({
                    id: Date.now(),
                    nome: nomeNovo,
                    grupo: grupoNovo,
                    data: dataNova,
                    cidade: cidadeNova
                });
            }
        } else {
            // Se não tem nomeOriginal, é novo
            experts.push({
                id: Date.now(),
                nome: nomeNovo,
                grupo: grupoNovo,
                data: dataNova,
                cidade: cidadeNova
            });
        }
        
        localStorage.setItem('experts', JSON.stringify(experts));
        console.log('Experts guardados no localStorage:', experts);
        
        alert('Especialista atualizado com sucesso!');
        sessionStorage.removeItem('editarRegisto');
        
        window.location.href = 'experts.html';
    });
});