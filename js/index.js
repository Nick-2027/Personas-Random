async function personas() {
    const respuesta = await fetch('https://randomuser.me/api');
    const datos = await respuesta.json();

    const persona = datos.results[0];

    const foto = persona.picture.large;
    const nombre =  `${persona.name.first} ${persona.name.last}`;
    const correo = persona.email;
    const país = persona.location.country;

    const cajita = document.getElementById("cajita");

    cajita.innerHTML = `
        <img src="${foto}">
        <h2>${nombre}</h2>
        <p>Correo: ${correo}</p>
        <p>País: ${país}</p>
        <button id="boton">Generar nuevo usuario</button>
    `;
    document
    .getElementById("boton")
    .addEventListener("click", personas);
    
}
personas();