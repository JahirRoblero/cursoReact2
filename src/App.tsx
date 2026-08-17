import { useEffect, useState } from "react";
import "./App.css";
import { Button } from "./components/Index";

function App() {
  //Es un componente inteligente porque tiene un stado
  //Un estado es el ligar donde se van a guardar las variables 
  //El componente intekligente tiene la logica de negocio
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Alan");
  //El usestate relaciona una variable para que despues pueda modificarse 
  //el set Permite modificar el valor

  //Cuando hablemos del Usestate, debemos entender de que todo esta ligado al
  //usestate
  //Ahora empezaremos usando hooks, ganchos de react.
  //Ganchos del mismisimo react.


  //Batching,si ejecutamos varios estados al mismo tiempo
  //Anida todo, el baching lo que lo hace eficiente esque el cambio de estado lo hace al terminar
  //todfo el estado de logica, todo se renderiza y actualiza hasta el final del render
  //pueden aver varios cambios pero todo 
  const countMore = () => {
    setCount((count) => count +1)
  }
 
  //Un useEffect maneja el ciclo de vida de un componente.
  //Conceptualmente se enseña eso pero asi no se usa.
  useEffect ( () => {
    //Logica ? que logica ? cuando se ejecuta esta logica ?
    //1 - cuando se monta el componente
    //2 - Cada vez que se modifique uno de los valores del state dentro de los valores de dependendia

    return () => {
      //Manejar el estado de la memoria.
      //
    }

  }, []) //si no agregamos el arreglo de dependencias eso se ejecuta cuando se cambie cualquier valor
  //Si ponemos un return dentro deun useEffect, se ejecute cuando el componente se destruya

  // (count) => count +1. lo que va cambiando es la variable auxiliar.



  //====================USO CORRECTO DEL USEEFFECT =====================
  //El uso correcto del useEffect es para sincronizar con entidades externas.
  //Por ejemplo:
  //Comunicarnos con un endpoint - entidad externa al componente.
  //Operaciones Asincronas.

  const changeName = () => {
    setName("Jahir");
  }

  return (
    <>
    <Button label={`count is ${count}`} parentMethod={countMore} ></Button>
    <p>{name}</p>
    <Button label="Change name" parentMethod={changeName}></Button>
    </> 
  );
}

export default App;
