import "./Barra.css";

interface Props {
  texto: string;
  imagenRuta: string;
  abrirBarralateral: () => void;
  estaAbierto: boolean;
}

export const Barra = ({
  texto,
  imagenRuta,
  abrirBarralateral,
  estaAbierto,
}: Props) => {
  return (
    <nav className="custom-barra">
      <button onClick={abrirBarralateral} className="abrir-sidebar">
        {!estaAbierto && (
            <img className="imagen-barras" src={imagenRuta}></img>
        )}
      </button>

      <h1 className="titulo-texto">{texto}</h1>

      <h1></h1>
    </nav>
  );
};
