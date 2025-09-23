function conmeakm(){
    //una variable es uyn espoacio de memoria que sirve para almacenar un valor
    //asigna el valor de la caja mts ingresado por el usuario a la var mts
    mts=parseInt(document.getElementById("cmts").value);
    //operacion
    km=mts/1000;
    //se manda el valor de la variable km en la caja de la pagina
    document.getElementById("rKM").value=km;

}