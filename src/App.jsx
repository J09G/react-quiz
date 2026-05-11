import { useState } from "react";
import preguntas from "./preguntas";
import Inicio from "./components/Inicio";
import Pregunta from "./components/Pregunta";
import Resultado from "./components/Resultado";

function App() {
  const [pantalla, setPantalla] = useState("inicio"); // "inicio" | "pregunta" | "resultado"
  const [indicePregunta, setIndicePregunta] = useState(0);
  const [puntaje, setPuntaje] = useState(0);

  function comenzar() {
    setIndicePregunta(0);
    setPuntaje(0);
    setPantalla("pregunta");
  }

  function responder(acerto) {
    const nuevoPuntaje = acerto ? puntaje + 1 : puntaje;
    const siguienteIndice = indicePregunta + 1;

    if (siguienteIndice >= preguntas.length) {
      setPuntaje(nuevoPuntaje);
      setPantalla("resultado");
    } else {
      if (acerto) setPuntaje(nuevoPuntaje);
      setIndicePregunta(siguienteIndice);
    }
  }

  return (
    <div className="fondo">
      {pantalla === "inicio" && <Inicio onComenzar={comenzar} />}
      {pantalla === "pregunta" && (
        <Pregunta
          pregunta={preguntas[indicePregunta]}
          indice={indicePregunta}
          total={preguntas.length}
          onResponder={responder}
        />
      )}
      {pantalla === "resultado" && (
        <Resultado
          puntaje={puntaje}
          total={preguntas.length}
          onReintentar={comenzar}
        />
      )}
    </div>
  );
}

export default App;
