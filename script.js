function abrirCarta(){

    document.getElementById("overlay").style.display = "flex";

    document.getElementById("musica").play();

}

function cerrarCarta(){

    document.getElementById("overlay").style.display = "none";

    document.getElementById("musica").pause();

}