// Inicializar os botões quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    // Determinar se estamos na página de sponsors ou experts
    const paginaAtual = window.location.pathname;
    const tipo = paginaAtual.includes('sponsors') ? 'sponsor' : 'expert';
    
    // Selecionar todas as linhas da tabela
    const linhas = document.querySelectorAll('tbody tr');
    
    linhas.forEach(linha => {
        const botoes = linha.querySelectorAll('button');
        
        botoes.forEach((botao, index) => {
            if (index === 0) {
                // Primeiro botão = EDITAR
                botao.addEventListener('click', function(e) {
                    e.preventDefault();
                    const nome = linha.cells[0].textContent.trim();
                    const animal = linha.cells[1].textContent.trim();
                    const data = linha.cells[2].textContent.trim();
                    editarRegisto(nome, animal, data, tipo);
                });
            } else if (index === 1) {
                // Segundo botão = VER
                botao.addEventListener('click', function(e) {
                    e.preventDefault();
                    const nome = linha.cells[0].textContent.trim();
                    const animal = linha.cells[1].textContent.trim();
                    const data = linha.cells[2].textContent.trim();
                    verRegisto(nome, animal, data);
                });
            } else if (index === 2) {
                // Terceiro botão = REMOVER
                botao.addEventListener('click', function(e) {
                    e.preventDefault();
                    const nome = linha.cells[0].textContent.trim();
                    removerRegisto(nome, linha, tipo);
                });
            }
        });
    });
});

// Função para carregar dados do localStorage e adicionar à tabela
function carregarDadosTabelaLocalStorage(tipo) {
    const chave = tipo === 'sponsor' ? 'sponsors' : 'experts';
    const dados = JSON.parse(localStorage.getItem(chave)) || [];
    
    const tbody = document.querySelector('tbody');
    if (!tbody) return;
    
    // Adicionar cada item do localStorage à tabela
    dados.forEach(item => {
        // Verificar se a linha já existe (para não duplicar)
        const linhaExistente = Array.from(tbody.querySelectorAll('tr')).some(tr => 
            tr.cells[0].textContent.trim() === item.nome
        );
        
        if (!linhaExistente) {
            const novaLinha = document.createElement('tr');
            
            const nomeTipo = tipo === 'sponsor' ? 'animal' : 'grupo';
            const valor = item[nomeTipo] || '';
            
            novaLinha.innerHTML = `
                <td class="pt-4">${item.nome}</td>
                <td class="pt-4">${valor}</td>
                <td class="pt-4">${item.data}</td>
                <td>
                    <button class="btn btn-outline-success mr-2"><i class="fas fa-edit"></i> EDITAR</button>
                    <button type="button" class="btn btn-outline-success mr-2"><i class="fas fa-search"></i> VER</button>
                    <button type="button" class="btn btn-outline-danger mr-2"><i class="fas fa-trash-alt"></i> REMOVER</button>
                </td>
            `;
            
            tbody.appendChild(novaLinha);
            
            // Adicionar event listeners aos botões da nova linha
            const botoes = novaLinha.querySelectorAll('button');
            
            botoes[0].addEventListener('click', function(e) {
                e.preventDefault();
                const nome = novaLinha.cells[0].textContent.trim();
                const animal = novaLinha.cells[1].textContent.trim();
                const data = novaLinha.cells[2].textContent.trim();
                editarRegisto(nome, animal, data, tipo);
            });
            
            botoes[1].addEventListener('click', function(e) {
                e.preventDefault();
                const nome = novaLinha.cells[0].textContent.trim();
                const animal = novaLinha.cells[1].textContent.trim();
                const data = novaLinha.cells[2].textContent.trim();
                verRegisto(nome, animal, data);
            });
            
            botoes[2].addEventListener('click', function(e) {
                e.preventDefault();
                const nome = novaLinha.cells[0].textContent.trim();
                removerRegisto(nome, novaLinha, tipo);
            });
        }
    });
}

// Função para editar um registo
function editarRegisto(nome, animal, data, tipo) {
    // Guardar os dados no sessionStorage para recuperar na página de edição
    const dados = {
        nome: nome,
        animal: animal,
        data: data
    };
    sessionStorage.setItem('editarRegisto', JSON.stringify(dados));
    
    // Determinar qual a página de edição baseado no tipo
    let pagina = tipo === 'sponsor' ? 'editSponsors.html' : 'editExperts.html';
    
    // Redirecionar
    window.location.href = pagina;
}

// Função para ver detalhes de um registo
function verRegisto(nome, animal, data) {
    const detalhes = `---- DETALHES ----\nNome: ${nome}\nAnimal/Tipo: ${animal}\nData de Criação: ${data}`;
    alert(detalhes);
}

// Função para remover um registo
function removerRegisto(nome, linha, tipo) {
    const confirmacao = confirm(`Tem a certeza que deseja remover ${nome}?`);
    if (confirmacao) {
        // Remover da tabela
        linha.remove();
        
        // Remover do localStorage
        const chave = tipo === 'sponsor' ? 'sponsors' : 'experts';
        let dados = JSON.parse(localStorage.getItem(chave)) || [];
        dados = dados.filter(item => item.nome !== nome);
        localStorage.setItem(chave, JSON.stringify(dados));
        
        alert(`${nome} foi removido com sucesso!`);
    }
}