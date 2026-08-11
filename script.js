const trilho = document.getElementById("sliderTrilho");

const barra = document.getElementById("sliderSelecao");

const thumbMin = document.getElementById("thumbMin");
const thumbMax = document.getElementById("thumbMax");

const textoMin = document.querySelector(".valor-minimo");
const textoMax = document.querySelector(".valor-maximo");

const inputValor = document.querySelector(".input-valor");

const minimo = 0;
const maximo = 2000;
const passoValor = 5;

let valorMin = 0;
let valorMax = 2000;

function atualizar(){

    const largura = trilho.clientWidth;

    const posMin = ((valorMin-minimo)/(maximo-minimo))*largura;

    const posMax = ((valorMax-minimo)/(maximo-minimo))*largura;

    thumbMin.style.left = posMin+"px";

    thumbMax.style.left = posMax+"px";

    barra.style.left = posMin+"px";

    barra.style.width = (posMax-posMin)+"px";

    textoMin.textContent = "R$ "+valorMin.toLocaleString("pt-BR");

    textoMax.textContent = "R$ "+valorMax.toLocaleString("pt-BR")+(valorMax === maximo ? "+" : "");

    inputValor.value = valorMin;

}

function arrastar(thumb, tipo){

    thumb.addEventListener("mousedown",function(e){

        e.preventDefault();

        function mover(event){

            const rect = trilho.getBoundingClientRect();

            let x = event.clientX-rect.left;

            if(x<0)x=0;

            if(x>rect.width)x=rect.width;

            let valor = Math.round(((x/rect.width)*(maximo-minimo)+minimo) / passoValor) * passoValor;

            if(tipo=="min"){

                if(valor>valorMax-50) valor=valorMax-50;

                valorMin=valor;

            }

            else{

                if(valor<valorMin+50) valor=valorMin+50;

                valorMax=valor;

            }

            atualizar();

        }

        function parar(){

            document.removeEventListener("mousemove",mover);

            document.removeEventListener("mouseup",parar);

        }

        document.addEventListener("mousemove",mover);

        document.addEventListener("mouseup",parar);

    });

}

arrastar(thumbMin,"min");

arrastar(thumbMax,"max");

atualizar();

// ================= FILTRO DE IDADE =================
const idadeTrilho = document.getElementById("idadeSliderTrilho");
const idadeBarra = document.getElementById("idadeSliderSelecao");
const idadeThumbMin = document.getElementById("idadeThumbMin");
const idadeThumbMax = document.getElementById("idadeThumbMax");
const textoIdadeMin = document.querySelector(".idade-minima");
const textoIdadeMax = document.querySelector(".idade-maxima");

const idadeMinimaPermitida = 18;
const idadeMaximaPermitida = 60;
let idadeMinima = 18;
let idadeMaxima = 60;

function atualizarIdade(){
    const largura = idadeTrilho.clientWidth;
    const posMin = ((idadeMinima - idadeMinimaPermitida) / (idadeMaximaPermitida - idadeMinimaPermitida)) * largura;
    const posMax = ((idadeMaxima - idadeMinimaPermitida) / (idadeMaximaPermitida - idadeMinimaPermitida)) * largura;

    idadeThumbMin.style.left = posMin + "px";
    idadeThumbMax.style.left = posMax + "px";
    idadeBarra.style.left = posMin + "px";
    idadeBarra.style.width = (posMax - posMin) + "px";

    textoIdadeMin.textContent = idadeMinima;
    textoIdadeMax.textContent = idadeMaxima === idadeMaximaPermitida ? idadeMaxima + "+" : idadeMaxima;
}

function arrastarIdade(thumb, tipo){
    thumb.addEventListener("mousedown", function(e){
        e.preventDefault();

        function mover(event){
            const rect = idadeTrilho.getBoundingClientRect();
            const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width));
            const idade = Math.round((x / rect.width) * (idadeMaximaPermitida - idadeMinimaPermitida) + idadeMinimaPermitida);

            if(tipo === "min"){
                idadeMinima = Math.min(idade, idadeMaxima - 1);
            } else {
                idadeMaxima = Math.max(idade, idadeMinima + 1);
            }

            atualizarIdade();
        }

        function parar(){
            document.removeEventListener("mousemove", mover);
            document.removeEventListener("mouseup", parar);
        }

        document.addEventListener("mousemove", mover);
        document.addEventListener("mouseup", parar);
    });
}

arrastarIdade(idadeThumbMin, "min");
arrastarIdade(idadeThumbMax, "max");
window.addEventListener("resize", atualizarIdade);
atualizarIdade();

// ================= SLIDERS DE APARÊNCIA =================
function configurarSliderAparencia(configuracao){
    const trilho = document.getElementById(configuracao.trilhoId);
    const barra = document.getElementById(configuracao.barraId);
    const thumbMinimo = document.getElementById(configuracao.thumbMinId);
    const thumbMaximo = document.getElementById(configuracao.thumbMaxId);
    const campoMinimo = document.querySelector(configuracao.campoMinimo);
    const campoMaximo = document.querySelector(configuracao.campoMaximo);
    const indicadorMinimo = document.querySelector(configuracao.indicadorMinimo);
    const indicadorMaximo = document.querySelector(configuracao.indicadorMaximo);
    let minimoSelecionado = configuracao.minimo;
    let maximoSelecionado = configuracao.maximo;

    function atualizar(atualizarCampos){
        const largura = trilho.clientWidth;
        const posMinima = ((minimoSelecionado - configuracao.minimo) / (configuracao.maximo - configuracao.minimo)) * largura;
        const posMaxima = ((maximoSelecionado - configuracao.minimo) / (configuracao.maximo - configuracao.minimo)) * largura;

        thumbMinimo.style.left = posMinima + "px";
        thumbMaximo.style.left = posMaxima + "px";
        barra.style.left = posMinima + "px";
        barra.style.width = (posMaxima - posMinima) + "px";
        indicadorMinimo.textContent = configuracao.formatarIndicador(minimoSelecionado, false);
        indicadorMaximo.textContent = configuracao.formatarIndicador(maximoSelecionado, true);

        if (atualizarCampos) {
            campoMinimo.value = configuracao.formatar(minimoSelecionado, false);
            campoMaximo.value = configuracao.formatar(maximoSelecionado, true);
        }
    }

    function arrastar(thumb, tipo){
        thumb.addEventListener("mousedown", function(evento){
            evento.preventDefault();

            function mover(eventoMover){
                const rect = trilho.getBoundingClientRect();
                const posicao = Math.max(0, Math.min(eventoMover.clientX - rect.left, rect.width));
                const valor = Math.round(((posicao / rect.width) * (configuracao.maximo - configuracao.minimo) + configuracao.minimo) / configuracao.passo) * configuracao.passo;

                if (tipo === "min") {
                    minimoSelecionado = Math.min(valor, maximoSelecionado - configuracao.passo);
                } else {
                    maximoSelecionado = Math.max(valor, minimoSelecionado + configuracao.passo);
                }

                atualizar(true);
                atualizarIndicadorAparencia(campoMinimo.closest(".lista-suspensa"));
            }

            function parar(){
                document.removeEventListener("mousemove", mover);
                document.removeEventListener("mouseup", parar);
            }

            document.addEventListener("mousemove", mover);
            document.addEventListener("mouseup", parar);
        });
    }

    function atualizarPeloCampo(campo, tipo){
        const textoDigitado = campo.value;
        const textoNormalizado = campo.closest(".faixa-altura") && !textoDigitado.includes(",") && /^\d{2,3}$/.test(textoDigitado)
            ? textoDigitado.charAt(0) + "." + textoDigitado.slice(1)
            : textoDigitado.replace(",", ".");
        const valorDigitado = Number.parseFloat(textoNormalizado);

        // Um campo vazio (ou o zero inicial de "Até") representa ausência de filtro.
        if (Number.isNaN(valorDigitado) || (tipo === "max" && valorDigitado === 0)) {
            atualizarIndicadorAparencia(campoMinimo.closest(".lista-suspensa"));
            return;
        }

        const valorAjustado = Math.round(
            Math.max(configuracao.minimo, Math.min(valorDigitado, configuracao.maximo)) / configuracao.passo
        ) * configuracao.passo;

        if (tipo === "min") {
            minimoSelecionado = Math.min(valorAjustado, maximoSelecionado - configuracao.passo);
        } else {
            maximoSelecionado = Math.max(valorAjustado, minimoSelecionado + configuracao.passo);
        }

        atualizar(true);
        atualizarIndicadorAparencia(campoMinimo.closest(".lista-suspensa"));
    }

    campoMinimo.addEventListener("change", function(){
        atualizarPeloCampo(campoMinimo, "min");
    });
    campoMaximo.addEventListener("change", function(){
        atualizarPeloCampo(campoMaximo, "max");
    });
    [campoMinimo, campoMaximo].forEach(function(campo){
        campo.addEventListener("keydown", function(evento){
            if (evento.key === "Enter") {
                campo.blur();
            }
        });
    });

    arrastar(thumbMinimo, "min");
    arrastar(thumbMaximo, "max");
    const listaRecolhivel = trilho.closest("details");
    if (listaRecolhivel) {
        listaRecolhivel.addEventListener("toggle", function(){
            if (listaRecolhivel.open) {
                atualizar(false);
            }
        });
    }
    window.addEventListener("resize", function(){ atualizar(false); });
    atualizar(false);
}

configurarSliderAparencia({
    trilhoId: "alturaSliderTrilho",
    barraId: "alturaSliderSelecao",
    thumbMinId: "alturaThumbMin",
    thumbMaxId: "alturaThumbMax",
    campoMinimo: ".faixa-altura label:first-child input",
    campoMaximo: ".faixa-altura label:last-child input",
    indicadorMinimo: ".altura-slider-minimo",
    indicadorMaximo: ".altura-slider-maximo",
    minimo: 0,
    maximo: 2.99,
    passo: 0.01,
    formatar: function(valor){ return valor === 0 ? "0" : valor.toFixed(2).replace(".", ","); },
    formatarIndicador: function(valor){ return valor === 0 ? "0" : valor.toFixed(2).replace(".", ","); }
});

configurarSliderAparencia({
    trilhoId: "pesSliderTrilho",
    barraId: "pesSliderSelecao",
    thumbMinId: "pesThumbMin",
    thumbMaxId: "pesThumbMax",
    campoMinimo: ".faixa-pes label:first-child input",
    campoMaximo: ".faixa-pes label:last-child input",
    indicadorMinimo: ".pes-slider-minimo",
    indicadorMaximo: ".pes-slider-maximo",
    minimo: 20,
    maximo: 49,
    passo: 1,
    formatar: function(valor, ehMaximo){ return ehMaximo && valor === 49 ? "49+" : String(valor); },
    formatarIndicador: function(valor){ return String(valor); }
});

// ================= CATEGORIAS DE IDADE =================
document.querySelectorAll(".categoria-idade").forEach(function(categoria){
    categoria.addEventListener("click", function(){
        const estaAtiva = categoria.classList.toggle("ativa");
        categoria.setAttribute("aria-pressed", estaAtiva);
    });
});

// Fumante e bebida aceitam uma escolha por grupo; idiomas aceitam múltiplas escolhas.
document.querySelectorAll(".categorias-outros, .categorias-idiomas-outros").forEach(function(lista){
    const opcoes = lista.querySelectorAll(".categoria-outros");

    opcoes.forEach(function(opcao){
        opcao.addEventListener("click", function(){
            const grupo = opcao.dataset.grupo;

            if (grupo === "idioma") {
                const estaAtiva = opcao.classList.toggle("ativa");
                opcao.setAttribute("aria-pressed", estaAtiva);
                return;
            }

            opcoes.forEach(function(outraOpcao){
                if (outraOpcao.dataset.grupo === grupo) {
                    const selecionada = outraOpcao === opcao;
                    outraOpcao.classList.toggle("ativa", selecionada);
                    outraOpcao.setAttribute("aria-pressed", selecionada);
                }
            });
        });
    });
});

// ================= SERVIÇOS =================
document.querySelectorAll(".categoria-servico").forEach(function(categoria){
    categoria.addEventListener("click", function(){
        const estaAtiva = categoria.classList.toggle("ativa");
        categoria.setAttribute("aria-pressed", estaAtiva);

        const lista = categoria.closest(".lista-servicos");
        if (lista) {
            lista.classList.toggle("com-filtro", lista.querySelector(".categoria-servico.ativa") !== null);
        }
    });
});

// ================= LOCAL E PAGAMENTO =================
// Estes filtros aceitam mais de uma alternativa selecionada.
document.querySelectorAll(".opcao-multipla").forEach(function(opcao){
    opcao.addEventListener("click", function(){
        const estaAtiva = opcao.classList.toggle("ativa");
        opcao.setAttribute("aria-pressed", estaAtiva);

        const lista = opcao.closest(".lista-servicos");
        if (lista) {
            lista.classList.toggle("com-filtro", lista.querySelector(".categoria-servico.ativa, .opcao-multipla.ativa") !== null);
        }
    });
});

// Destaca a categoria de Práticas ou Massagens quando há uma opção marcada.
document.querySelectorAll(".lista-servicos").forEach(function(lista){
    const opcoes = lista.querySelectorAll(".opcao-pratica-confirmacao input");

    if (!opcoes.length) {
        return;
    }

    const atualizarIndicador = function(){
        lista.classList.toggle("com-filtro", Array.from(opcoes).some(function(opcao){
            return opcao.checked;
        }));
    };

    opcoes.forEach(function(opcao){
        opcao.addEventListener("change", atualizarIndicador);
    });

    atualizarIndicador();
});

// ================= FILTROS RECOLHÍVEIS =================
document.querySelectorAll(".cabecalho-acordeao").forEach(function(cabecalho){
    cabecalho.addEventListener("click", function(){
        const conteudo = document.getElementById(cabecalho.getAttribute("aria-controls"));
        const aberto = cabecalho.getAttribute("aria-expanded") === "true";

        cabecalho.setAttribute("aria-expanded", !aberto);
        conteudo.hidden = aberto;
    });
});

document.querySelectorAll(".caixa-aparencia").forEach(function(caixa){
    caixa.addEventListener("click", function(){
        const estaAtiva = caixa.classList.toggle("ativa");
        caixa.setAttribute("aria-pressed", estaAtiva);
    });
});

// ================= TIPO DE ATENDIMENTO =================
const categoriasAtendimento = document.querySelectorAll(".filtro-atendimento .categoria");

categoriasAtendimento.forEach(function(categoria){
    categoria.addEventListener("click", function(event){
        event.preventDefault();

        categoriasAtendimento.forEach(function(outraCategoria){
            const selecionada = outraCategoria === categoria;
            outraCategoria.classList.toggle("selecionada", selecionada);
            outraCategoria.setAttribute("aria-pressed", selecionada);
        });
    });
});

// ================= GÊNERO =================
const opcoesGenero = document.querySelectorAll(".gender-menu .gender-item");

opcoesGenero.forEach(function(opcao){
    opcao.addEventListener("click", function(event){
        event.preventDefault();

        const indiceSelecionado = Array.from(opcoesGenero).indexOf(opcao);

        opcoesGenero.forEach(function(outraOpcao, indice){
            const selecionada = outraOpcao === opcao;
            outraOpcao.classList.toggle("active", selecionada);
            outraOpcao.classList.toggle(
                "divisor-destaque",
                indice === indiceSelecionado || indice === indiceSelecionado - 1
            );
            outraOpcao.setAttribute("aria-pressed", selecionada);
        });
    });
});

// Mantém os separadores corretos já destacados na opção inicial (Mulheres).
opcoesGenero[0].classList.add("divisor-destaque");

// Mostra em amarelo a categoria de Aparência que possui filtros selecionados.
function atualizarIndicadorAparencia(lista){
    const possuiFiltroAtivo = lista.querySelector(".opcao-multipla.ativa, .caixa-aparencia.ativa, .opcao-peito-confirmacao input:checked, .opcao-aparencia-confirmacao input:checked") !== null;
    const camposAltura = lista.querySelectorAll(".faixa-altura input");
    const camposPes = lista.querySelectorAll(".faixa-pes input");
    const possuiAlturaDefinida = camposAltura.length > 0 && (camposAltura[0].value !== "0" || camposAltura[1].value !== "0");
    const possuiPesDefinidos = camposPes.length > 0 && (camposPes[0].value !== "0" || camposPes[1].value !== "0");

    lista.classList.toggle("com-filtro", possuiFiltroAtivo || possuiAlturaDefinida || possuiPesDefinidos);
}

document.querySelectorAll(".filtro-aparencia .opcao-multipla, .filtro-aparencia .caixa-aparencia").forEach(function(opcao){
    opcao.addEventListener("click", function(){
        atualizarIndicadorAparencia(opcao.closest(".lista-suspensa"));
    });
});

document.querySelectorAll(".filtro-aparencia .opcao-peito-confirmacao input, .filtro-aparencia .opcao-aparencia-confirmacao input").forEach(function(opcao){
    opcao.addEventListener("change", function(){
        atualizarIndicadorAparencia(opcao.closest(".lista-suspensa"));
    });
});

document.querySelectorAll(".filtro-aparencia .faixa-altura input, .filtro-aparencia .faixa-pes input").forEach(function(campo){
    campo.addEventListener("input", function(evento){
        if (campo.closest(".faixa-pes")) {
            campo.value = campo.value.replace(/\D/g, "").slice(0, 2);
            atualizarIndicadorAparencia(campo.closest(".lista-suspensa"));
            return;
        }

        // Ao apagar, não recria a vírgula: assim ela pode ser removida normalmente.
        if (evento.inputType && evento.inputType.startsWith("delete")) {
            atualizarIndicadorAparencia(campo.closest(".lista-suspensa"));
            return;
        }

        const digitos = campo.value.replace(/\D/g, "").slice(0, 3);

        if(digitos.length > 0){
            const inteiro = Math.min(Number(digitos.charAt(0)), 3);
            campo.value = inteiro + "," + digitos.slice(1);
        }

        atualizarIndicadorAparencia(campo.closest(".lista-suspensa"));
    });

    campo.addEventListener("focus", function(){
        if(campo.value === "0"){
            campo.value = "";
        }
    });

    campo.addEventListener("blur", function(){
        if(campo.value === ""){
            campo.value = "0";
            atualizarIndicadorAparencia(campo.closest(".lista-suspensa"));
        }
    });
});

document.querySelectorAll(".filtro-aparencia .lista-suspensa").forEach(atualizarIndicadorAparencia);

// As listas de Preferências usam seleções independentes por botão.
document.querySelectorAll(".lista-preferencia").forEach(function(lista){
    const opcoes = lista.querySelectorAll('input[type="checkbox"]');

    opcoes.forEach(function(opcao){
        opcao.addEventListener("change", function(){
            const possuiSelecao = Array.from(opcoes).some(function(outraOpcao){
                return outraOpcao.checked;
            });

            lista.classList.toggle("com-filtro", possuiSelecao);
        });
    });
});

// ================= PERÍODO DESEJADO =================
document.querySelectorAll(".periodo-desejado").forEach(function(lista){
    const atualizarIndicadorPeriodo = function(){
        const possuiSelecao = lista.querySelector(".opcoes-periodo input:checked") !== null;
        lista.classList.toggle("com-selecao", possuiSelecao);

        lista.querySelectorAll(".opcoes-periodo label").forEach(function(rotulo){
            const selecionada = rotulo.querySelector("input").checked;
            rotulo.classList.toggle("selecionada", selecionada);
        });
    };

    lista.querySelectorAll(".opcoes-periodo input").forEach(function(opcao){
        opcao.addEventListener("change", function(){
            const opcaoTodos = lista.querySelector('input[value="todos"]');

            if(opcao.value === "todos" && opcao.checked){
                lista.querySelectorAll('.opcoes-periodo input:not([value="todos"])').forEach(function(outraOpcao){
                    outraOpcao.checked = false;
                });
            } else if(opcao.checked){
                opcaoTodos.checked = false;
            }

            atualizarIndicadorPeriodo();
        });
    });

    lista.addEventListener("toggle", function(){
        lista.classList.toggle("aberta", lista.open);
    });

    lista.classList.toggle("aberta", lista.open);
    atualizarIndicadorPeriodo();
});

// O painel de filtros começa abaixo do cabeçalho. Sua altura deve ocupar apenas
// o espaço visível restante, para que o fim da rolagem exiba todo o bloco "Outros".
function ajustarAlturaVisivelDoPainel() {
    const painel = document.querySelector(".painel-filtros");

    if (!painel || window.matchMedia("(max-width: 800px)").matches) {
        return;
    }

    const espacoDisponivel = Math.max(0, window.innerHeight - painel.getBoundingClientRect().top);
    painel.style.setProperty("--altura-visivel-painel", espacoDisponivel + "px");
}

window.addEventListener("resize", ajustarAlturaVisivelDoPainel);
window.addEventListener("load", ajustarAlturaVisivelDoPainel);
ajustarAlturaVisivelDoPainel();
