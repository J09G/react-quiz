function Inicio({ onComenzar }) {
  return (
    <div className="tarjeta">
      <h1>React Quiz</h1>
      <p className="descripcion">
        Pon a prueba tus conocimientos sobre React. <br />
        5 preguntas de opción múltiple. ¿Listo?
      </p>
      <button className="btn-comenzar" onClick={onComenzar}>
        Comenzar
      </button>
    </div>
  );
}

export default Inicio;
