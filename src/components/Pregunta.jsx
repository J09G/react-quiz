import { useState } from "react";

function Pregunta({ pregunta, indice, total, onResponder }) {
  const [seleccionada, setSeleccionada] = useState(null);

  function manejarClick(opcion) {
    if (seleccionada) return; // bloquea si ya respondio
    setSeleccionada(opcion);
  }

  function manejarSiguiente() {
    const acerto = seleccionada === pregunta.correcta;
    onResponder(acerto);
    setSeleccionada(null);
  }

  function colorBoton(opcion) {
    if (!seleccionada) return "";
    if (opcion === pregunta.correcta) return "btn-correcto";
    if (opcion === seleccionada) return "btn-incorrecto";
    return "";
  }

  return (
    <div className="tarjeta">
      <p className="contador">
        Pregunta {indice + 1} / {total}
      </p>
      <h2 className="texto-pregunta">{pregunta.texto}</h2>

      <div className="opciones">
        {pregunta.opciones.map((opcion) => (
          <button
            key={opcion}
            className={`btn-opcion ${colorBoton(opcion)}`}
            onClick={() => manejarClick(opcion)}
          >
            {opcion}
          </button>
        ))}
      </div>

      {seleccionada && (
        <div className="feedback">
          {seleccionada === pregunta.correcta ? "¡Correcto!" : `Incorrecto. Era: ${pregunta.correcta}`}
          <button className="btn-siguiente" onClick={manejarSiguiente}>
            {indice + 1 < total ? "Siguiente" : "Ver resultado"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Pregunta;
