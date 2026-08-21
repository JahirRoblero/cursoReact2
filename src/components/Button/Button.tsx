import "./Button.css";

interface Props {
    label: string,
    parentMethod: () => void
}

//Otra forma de exportar un componente
//Ahora la pregu
//Este es un componente tonto porque no tiene estado
export const Button = ({label, parentMethod} : Props) => {
    return (
        <button className="custom-button" onClick={parentMethod}>
            El label  es: {label}
        </button>
    );
}

//Minuto 2:30