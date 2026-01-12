const pantalla = document.querySelector(".pantalla");
const botones = document.querySelectorAll(".btn");
 /*Al ser botones = document.querySelectorAll,
  se crea un array,
que podemos recorrer */

botones.forEach ( boton => {

    boton.addEventListener( "click", () =>{
   //Trae contenido del boton 
const botonApretado = boton.textContent;
if( boton.id === "c"){

    pantalla.textContent = "0";
/* todo lo que se haga despues del return no se ejecutara */
    return;
}

if ( boton.id === "borrar"){

//Evaluamos la longitud del contenido para que cuando solo haya uno y se borre se ponga en 0 
if(pantalla.textContent.length === 1 || pantalla.textContent === "Errooor"){
    pantalla.textContent =  "0";
    
}
else{
    /* La funcion slice nos permite arracar como lo es la posición desde donde inicia hasta donde termina , si no sabemos la cantidad exacta pero 
querememos eliminar el ultimo utilizamos -1 */
    pantalla.textContent = pantalla.textContent.slice(0,-1);

    
}
return;

// Función eval nos permite evaluar lo que en este caso este en pantalla ( Pantalla.textContent)
}

if  ( boton.id === "igual"){

    try {
        pantalla.textContent = eval(pantalla.textContent);
    }
    catch{

        pantalla.textContent = "Errooor";
    }
    return;
}

if (pantalla.textContent === "0" ||  pantalla.textContent === "Errooor"){
    pantalla.textContent = botonApretado;
}
else{
    pantalla.textContent += botonApretado;
}
    })
})

