import "./inicio.css";
import { BarraLateral } from "../components/BarraLateral/BarraLateral";
import { useState } from "react";
import { Barra } from "../components/Barra/Barra";
import lineasLaterales from "../assets/lineasLaterales.svg";

function Inicio() {
  const [estaAbierto, setEstaAbierto] = useState(false);
  return (
    <>
      <BarraLateral
        estaAbierto={estaAbierto}
        alcerrarSesion={() => setEstaAbierto(false)}
      ></BarraLateral>
      
      <Barra
        texto="Kung Fu Martial Arts Academy"
        imagenRuta={lineasLaterales}
        estaAbierto = {estaAbierto}
        abrirBarralateral={() => setEstaAbierto(true)}
      ></Barra>
    </>
  );
}

export default Inicio;
