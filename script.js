// Atributos iniciais do jogador
let estado = {
    ano: 1,
    moeda: 100,
    sustentabilidade: 50,
    produtividade: 50
};

// Atualiza os dados exibidos na tela HTML
function atualizarTela() {
    document.getElementById("ano").innerText = estado.ano;
    document.getElementById("moeda").innerText = `R$ ${estado.moeda}`;
    document.getElementById("sustentabilidade").innerText = `${estado.sustentabilidade}%`;
    document.getElementById("produtividade").innerText = `${estado.produtividade}%`;
}

// Controla a mecânica principal a cada escolha do jogador
function jogarTurno(acao) {
    // 1. Aplicar os efeitos da ação escolhida
    if (acao === 'drones') {
        if (estado.moeda < 30) return alert("Créditos insuficientes!");
        estado.moeda -= 30;
        estado.sustentabilidade += 15;
        estado.produtividade += 10;
    } else if (acao === 'monocultura') {
        estado.moeda += 40;
        estado.sustentabilidade -= 20;
        estado.produtividade += 20;
    } else if (acao === 'reflorestar') {
        if (estado.moeda < 20) return alert("Créditos insuficientes!");
        estado.moeda -= 20;
        estado.sustentabilidade += 30;
    } else if (acao === 'bioinsumos') {
        if (estado.moeda < 25) return alert("Créditos insuficientes!");
        estado.moeda -= 25;
        estado.sustentabilidade += 20;
        estado.produtividade += 15;
    }

    // Avança o cronômetro do jogo
    estado.ano += 1;

    // 2. Gerar e processar evento aleatório do turno
    let textoEvento = processarEventoAleatorio();

    // 3. Limitar os atributos entre os extremos de 0% e 100%
    estado.sustentabilidade = Math.max(0, Math.min(100, estado.sustentabilidade));
    estado.produtividade = Math.max(0, Math.min(100, estado.produtividade));

    // Atualiza o painel visual
    atualizarTela();
    document.getElementById("evento").innerText = textoEvento;

    // 4. Validar condições de fim de jogo
    checarFimDeJogo();
}

function processarEventoAleatorio() {
    let chance = Math.random();
    
    if (chance < 0.3) {
        // Evento Negativo (Seca)
        if (estado.sustentabilidade < 50) {
            estado.produtividade -= 15;
            return "💥 SECA EXTREMA! Como sua sustentabilidade estava baixa, o solo não reteve água. Perda de 15% em produtividade.";
        } else {
            estado.moeda += 10;
            return "☀️ SECA MODERADA! Suas técnicas sustentáveis de manejo de água protegeram a plantação. Você ainda lucrou com a alta dos preços!";
        }
    } else if (chance < 0.6) {
        // Evento Positivo (Crédito de Carbono)
        if (estado.sustentabilidade > 70) {
            estado.moeda += 40;
            return "💰 CRÉDITO DE CARBONO! Sua fazenda capturou muito CO2. Você recebeu um bônus de R$ 40 do mercado internacional!";
        } else {
            return "🌤️ O clima correu dentro da normalidade este ano. A rotina segue firme.";
        }
    } else {
        return "🌱 Safra estável. O mercado valorizou os produtos de origem tecnológica responsável.";
    }
}

function checarFimDeJogo() {
    // Condições de Derrota
    if (estado.moeda < -50) {
        alert("FIM DE JOGO: Falência! Suas dívidas acumularam e o banco tomou as terras.");
        reiniciarJogo();
    } else if (estado.sustentabilidade <= 0) {
        alert("FIM DE JOGO: Desastre Ecológico! Seu solo tornou-se completamente infértil e desértico.");
        reiniciarJogo();
    } 
    // Condições de Vitória
    else if (estado.sustentabilidade >= 100 && estado.produtividade >= 100) {
        alert(`🏆 PARABÉNS! No ano ${estado.ano}, sua fazenda atingiu a perfeição do Agroforte. Produtividade máxima em perfeita harmonia com a natureza!`);
        reiniciarJogo();
    }
}

function reiniciarJogo() {
    estado = { ano: 1, moeda: 100, sustentabilidade: 50, productivity: 50, produtividade: 50 };
    atualizarTela();
    document.getElementById("evento").innerText = "O jogo foi resetado. Faça sua primeira escolha!";
}