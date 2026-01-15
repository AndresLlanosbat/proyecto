import React, { useState } from 'react';

export const Primercomponente = () => {
 //et nombre = "Andres";
  let web = "Andresweb";

  const [nombre, setNombre]= useState("Victor")

let cursos = [
    "Master en JavaScript",
    "Master en PHP",
    "Master en React",
    "Master en CSS"
];

const cambiarNombre = (nuevoNombre) => {
  setNombre(nuevoNombre);
}


  return (
    <div>
        <h1>Primercomponente</h1>
        <p>Este es un texto de mi primer componente</p>
         <p>Mi nombre es:{nombre}</p>
         <p>Mi web es:{web}</p>

    <button onClick={e => cambiarNombre("VICTOR ROBLES WEB")}>
  Cambiar nombre
</button>


         
<h2>Cursos:</h2>
<ul>
{
    cursos.map((curso, indice) => {
        return (<li key={indice}>
            {curso}
        </li>);
    })
}
</ul>

        </div>

  )
}



