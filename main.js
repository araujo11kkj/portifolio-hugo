let imagens = [
  "cachorro1.jpg",
  "cachorro2.jpg",
  "gato1.jpg",
  "gato2.jpg"
];

let imagemAtual = 0;

function proximaImagem() {
  imagemAtual++;

  if (imagemAtual >= imagens.length) {
    imagemAtual = 0;
  }

  document.getElementById("imagem").src = imagens[imagemAtual];
}

function voltarImagem() {
  imagemAtual--;

  if (imagemAtual < 0) {
    imagemAtual = imagens.length - 1;
  }

  document.getElementById("imagem").src = imagens[imagemAtual];
}

function mostrarMensagem() {
  document.getElementById("mensagem").innerHTML =
    "Nunca abandone um animal. Caso veja maus-tratos, denuncie para as autoridades.";
}

function tocarMusica() {
  document.getElementById("musica").play();
}

function pausarMusica() {
  document.getElementById("musica").pause();
}