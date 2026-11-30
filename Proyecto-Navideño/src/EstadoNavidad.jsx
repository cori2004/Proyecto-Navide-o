import { useState } from "react";

function EstadoNavidad() {
  const [lucesEncendidas, setLucesEncendidas] = useState(false);
  const [contador, setContador] = useState(0);

  const quitarAdorno = () => {
    setContador((prev) => (prev > 0 ? prev - 1 : 0));
  };

  return (
    <div className="caja">
      <h3>Componente con estados</h3>
      <p>Luces navideñas: {lucesEncendidas ? "Encendidas" : "Apagadas"}</p>
      <button onClick={() => setLucesEncendidas(!lucesEncendidas)}>
        Cambiar luces
      </button>

      <p style={{ marginTop: "10px" }}>Adornos colocados: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>+1 Adorno</button>
      <button
        onClick={quitarAdorno}
        disabled={contador === 0}
        style={{ marginLeft: "8px" }}
      >
        -1 Adorno
      </button>
    </div>
  );
}

export default EstadoNavidad;