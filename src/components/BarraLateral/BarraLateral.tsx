import "./BarraLateral.css";

export const BarraLateral = ({ estaAbierto, alcerrarSesion }) => {
  return (
    <div
      className={["barra-lateral", estaAbierto ? "barra-lateral-abierta" : ""]
        .filter(Boolean)
        .join(" ")}
    >

      {estaAbierto && (
        <div className="contenedor-boton-cerrar">
          <button className="button-barra-cerrar" onClick={alcerrarSesion}>x</button>
        </div>
      )}

      <div className="contenedor-botones">
        <button className="button-barra">Inicio</button>
        <button className="button-barra">Horario de clases</button>
        <button className="button-barra">Uniformes</button>
        <button className="button-barra">Torneos</button>
      </div>
    </div>
  );
};
