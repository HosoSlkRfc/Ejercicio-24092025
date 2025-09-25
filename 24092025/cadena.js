function concacad (){
    nombcli=document.getElementById("cnom").value;
    apecli=document.getElementById("capepa").value;
    apeclim=document.getElementById("capema").value;
    cnccl=nombcli+" "+apecli+" "+apeclim+" ";
    document.getElementById("cncl").value=cnccl;
    //el metodo charAt trae el valor de la posicion que se manda en el pametro.
    document.getElementById("cptx").value=cnccl.charAt(7);
}