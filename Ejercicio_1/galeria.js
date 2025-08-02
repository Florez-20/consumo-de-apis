document.addEventListener("DOMContentLoaded", () => {
  const boton = document.querySelector(".btn-consultar");
  const resultado = document.querySelector(".resultado");

  boton.addEventListener("click", async () => {
    try {
      const respuesta = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=10');
      const fotos = await respuesta.json();

      resultado.innerHTML = ''; 

      fotos.forEach(foto => {
        const tarjeta = `
          <div class="card m-2" style="width: 18rem;">
            <img src="https://picsum.photos/300?random=${foto.id}" class="card-img-top" alt="foto">

            <div class="card-body">
              <h5 class="card-title">${foto.title}</h5>
            </div>
          </div>
        `;
        resultado.innerHTML += tarjeta;
      });

    } catch (error) {
      console.error("Error al cargar las imágenes", error);
      resultado.innerHTML = `<p class="text-danger">Error al cargar las imágenes</p>`;
    }
  });
});
