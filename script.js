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

// ================= CATEGORIAS DE IDADE =================
document.querySelectorAll(".categoria-idade").forEach(function(categoria){
    categoria.addEventListener("click", function(){
        const estaAtiva = categoria.classList.toggle("ativa");
        categoria.setAttribute("aria-pressed", estaAtiva);
    });
});

// ================= SERVIÇOS =================
document.querySelectorAll(".categoria-servico").forEach(function(categoria){
    categoria.addEventListener("click", function(){
        const estaAtiva = categoria.classList.toggle("ativa");
        categoria.setAttribute("aria-pressed", estaAtiva);
    });
});

// ================= LOCAL E PAGAMENTO =================
// Estes filtros aceitam mais de uma alternativa selecionada.
document.querySelectorAll(".opcao-multipla").forEach(function(opcao){
    opcao.addEventListener("click", function(){
        const estaAtiva = opcao.classList.toggle("ativa");
        opcao.setAttribute("aria-pressed", estaAtiva);
    });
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
    const possuiFiltroAtivo = lista.querySelector(".opcao-multipla.ativa, .caixa-aparencia.ativa") !== null;
    const possuiAlturaDefinida = Array.from(lista.querySelectorAll(".faixa-altura input")).some(function(campo){
        return Number(campo.value.replace(",", ".")) > 0;
    });

    lista.classList.toggle("com-filtro", possuiFiltroAtivo || possuiAlturaDefinida);
}

document.querySelectorAll(".filtro-aparencia .opcao-multipla, .filtro-aparencia .caixa-aparencia").forEach(function(opcao){
    opcao.addEventListener("click", function(){
        atualizarIndicadorAparencia(opcao.closest(".lista-suspensa"));
    });
});

document.querySelectorAll(".filtro-aparencia .faixa-altura input").forEach(function(campo){
    campo.addEventListener("input", function(){
        const digitos = campo.value.replace(/\D/g, "").slice(0, 3);

        if(digitos.length > 0){
            const inteiro = Math.min(Number(digitos.charAt(0)), 3);
            campo.value = inteiro + "," + digitos.slice(1);
        }

        atualizarIndicadorAparencia(campo.closest(".lista-suspensa"));
    });

    campo.addEventListener("focus", function(){
        if(campo.value === "0"){
            campo.select();
        }
    });
});

document.querySelectorAll(".filtro-aparencia .lista-suspensa").forEach(atualizarIndicadorAparencia);
