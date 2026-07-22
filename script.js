const imagemPrincipal = document.querySelector('.imagem-principal')

const botoes = document.querySelectorAll('.btn')

botoes.forEach((botao) => {
    botao.addEventListener('click', () => {
        const caminhoNovaImagem = botao.getAttribute('data-image');

        imagemPrincipal.src = caminhoNovaImagem;

        animalAtual = caminhoNovaImagem;
    })

});

//Simbora



const btnDetalhes = document.getElementById('btn-modal');
const modal = document.getElementById('modal-detalhes');
const btnFechar = document.getElementById('fechar-modal');
const tituloAnimal = document.getElementById('titulo-animal');
const descricaoAnimal = document.getElementById('descricao-animal');

let animalAtual = "";

const informacoesAnimais = {
    "gato.jpg": {
        nome: "Gato",
        descricao: "Os gatos são pequenos mamíferos carnívoros, muito conhecidos por serem ágeis, independentes e ótimos caçadores de roedores."
    },
    "cachorro.jpg": {
        nome: "Cachorro",
        descricao: "O cachorro é o melhor amigo do homem. São mamíferos leais, afetuosos e existem em diversas raças e tamanhos."
    },
    "leao.jpg": {
        nome: "Leão",
        descricao: "Conhecido como o rei da selva, o leão é um grande felino que vive em bandos e é um dos predadores mais temidos da savana."
    },
    "elefante.jpg": {
        nome: "Elefante",
        descricao: "Os elefantes são os maiores mamíferos terrestres do planeta, destacando-se por sua inteligência, memória e sua longa tromba."
    },
    "tubarao.jpg": {
        nome: "Tubarão",
        descricao: "Os tubarões são peixes cartilaginosos e predadores dos oceanos, com sentidos extremamente aguçados para caça."
    }
};



btnDetalhes.addEventListener('click', () => {

    if (animalAtual === "") {
        alert("Por favor, selecione um animal primeiro clicando em um dos botões acima!");
        return;
    }


    tituloAnimal.textContent = informacoesAnimais[animalAtual].nome;
    descricaoAnimal.textContent = informacoesAnimais[animalAtual].descricao;
    modal.style.display = 'block';
});


btnFechar.addEventListener('click', () => {
    modal.style.display = 'none';
});


window.addEventListener('click', (evento) => {
    if (evento.target === modal) {
        modal.style.display = 'none';
    }
});