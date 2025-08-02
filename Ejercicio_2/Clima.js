const btn = document.getElementById("btnBuscar");
const inputCiudad = document.getElementById("ciudad");
const resultado = document.getElementById("resultado");


const apiKey = "6b98625f3a6f5b532bbe4ca2a1856b21";

btn.addEventListener("click", async () => {
  const ciudad = inputCiudad.value.trim();

  if (ciudad === "") {
    resultado.innerHTML = "Por favor, escribe una ciudad.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Ciudad no encontrada");

    const datos = await res.json();
    const temp = datos.main.temp;
    const desc = datos.weather[0].description;

    resultado.innerHTML = `
      <p>🌡️ Temperatura en <strong>${ciudad}</strong>: <strong>${temp}°C</strong></p>
      <p>☁️ Condición: ${desc}</p>
    `;
  } catch (error) {
    resultado.innerHTML = `❌ Error: ${error.message}`;
  }
});
