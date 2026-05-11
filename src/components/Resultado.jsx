function Resultado({ puntaje, total, onReintentar }) {
  function mensaje() {
    if (puntaje === total) return "¡Perfecto! Eres un experto en React.";
    if (puntaje >= 3) return "¡Muy bien! Tienes una buena base.";
    if (puntaje >= 1) return "Puedes mejorar. ¡Sigue estudiando!";
    return "Sin puntos. ¡No te rindas, vuelve a intentarlo!";
  }

  return (
    <div className="tarjeta">
      <h2>Resultado final</h2>
      <p className="puntaje">
        {puntaje} / {total}
      </p>
      <p className="mensaje-resultado">{mensaje()}</p>
      <button className="btn-comenzar" onClick={onReintentar}>
        Reintentar
      </button>
    </div>
  );
}

export default Resultado;
