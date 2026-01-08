// M4 · Lección 5 · Ejercicio Práctico 1
// Programa que cuenta la cantidad total de vocales
// presentes en una lista de palabras ingresadas por el usuario.

// 1) Función expresiva que recibe un string y retorna
// la cantidad de vocales que contiene.
// Se cubren vocales con y sin tilde.
const contarVocales = (texto) => {
  const vocales = "aáeéiíoóuúAÁEÉIÍOÓUÚ";
  let cantidadVocales = 0;

  // for...of recorre cada caracter individualmente
  for (const letra of texto) {
    // Pasamos la letra a minúscula para simplificar la comparación
    if (vocales.includes(letra)) {
      cantidadVocales++;
    }
  }

  return cantidadVocales;
};

// 2) Función que toma el contenido del textarea,
// lo separa en líneas (palabras) y usa la función contarVocales.
function procesarTexto() {
  const textarea = document.getElementById("texto");
  const resultado = document.getElementById("resultado");
  const detalle = document.getElementById("detalle");

  const texto = textarea.value.trim();

  // Validación básica: campo vacío
  if (!texto) {
    resultado.textContent = "⚠️ Primero ingresa una o más palabras.";
    detalle.textContent = "";
    return;
  }

  // Separamos por saltos de línea en un arreglo de palabras
  // filter(Boolean) elimina líneas vacías (ej.: saltos dobles)
  const palabras = texto.split("\n").map((p) => p.trim()).filter(Boolean);

  // Unimos todas las palabras en un solo string, sin separador,
  // tal como plantea la pauta del ejercicio (join("")).
  const textoUnido = palabras.join("");

  // Llamamos a la función expresiva que cuenta vocales
  const totalVocales = contarVocales(textoUnido);

  // Mostramos el resultado en la interfaz
  resultado.textContent =
    "🔎 Todas las palabras ingresadas tienen " +
    totalVocales +
    " vocales en total.";

  // Mensaje de detalle adicional
  detalle.textContent =
    "Palabras ingresadas: [" +
    palabras.join(", ") +
    "]. Longitud total del texto: " +
    textoUnido.length +
    " caracteres.";

  // También podemos mostrar el resultado formateado en la consola,
  // usando %d para indicar un número (como sugiere la lámina).
  console.log(
    "Todas las palabras ingresadas en total tienen %d vocales",
    totalVocales
  );
}

// 3) Función de utilidad para limpiar la interfaz
function limpiarFormulario() {
  document.getElementById("texto").value = "";
  document.getElementById("resultado").textContent =
    "Aún no se han procesado palabras.";
  document.getElementById("detalle").textContent = "";
}

// 4) Asignación de eventos a los botones (cuando el DOM está listo)
document.addEventListener("DOMContentLoaded", () => {
  document
    .getElementById("btnContar")
    .addEventListener("click", procesarTexto);

  document
    .getElementById("btnLimpiar")
    .addEventListener("click", limpiarFormulario);

  // Permitir ejecutar con Ctrl+Enter dentro del textarea
  document.getElementById("texto").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.ctrlKey) {
      procesarTexto();
    }
  });
});