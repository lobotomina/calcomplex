function calcularPontuacao() {
    // Mapear IDs dos campos para valores
    const campos = {
        formato_processo: 'formato_processo',
        paginas: 'paginas',
        envolvidos: 'envolvidos',
        testemunhas: 'testemunhas',
        licitacao: 'licitacao',
        orcamento: 'orcamento',
        assedio: 'assedio',
        dirigentes: 'dirigentes',
        tema_complexo: 'tema_complexo',
        crime_ilicito: 'crime_ilicito',
        gravidade: 'gravidade'
    };

    // Calcular pontuação total
    let pontuacaoTotal = 0;
    Object.values(campos).forEach(id => {
        pontuacaoTotal += parseInt(document.getElementById(id).value);
    });

    // Classificar complexidade
    const classificacao = obterClassificacao(pontuacaoTotal);

    // Exibir resultado
    exibirResultado(pontuacaoTotal, classificacao);
}

function obterClassificacao(pontuacao) {
    if (pontuacao <= 24) {
        return { texto: 'Baixa', classe: 'destaque-baixa' };
    } else if (pontuacao <= 49) {
        return { texto: 'Média', classe: 'destaque-média' };
    } else {
        return { texto: 'Alta', classe: 'destaque-alta' };
    }
}

function exibirResultado(pontuacao, classificacao) {
    const pontuacaoElement = document.getElementById('pontuacaoTotal');
    const classificacaoElement = document.getElementById('classificacao');

    // Atualizar pontuação
    pontuacaoElement.textContent = pontuacao;

    // Atualizar classificação com classe apropriada
    classificacaoElement.textContent = classificacao.texto;
    classificacaoElement.className = classificacao.classe;
}
