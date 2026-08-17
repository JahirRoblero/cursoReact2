import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

//CreateRoom es un metodo que viene de react-dom
//Siempre que algo venga del dom significa que va estar trabajando con dom,
//porque busca el componente donde este el id root
createRoot(document.getElementById('root')!).render(
  //Porque aparece StrictMode, que es: Es un modo que trata de controlar la manera en que funcionan los componentes
  //Crea el componente, lo monta y lo vuelve a cargar.
  //Controlla el correcto funcionamiento del componente, en produccion esto se quita.
  <StrictMode>
    <App />
  </StrictMode>,
  //Esta arquitectura es una singlePageApplication, aplicacion que solo carga un html y todo carga ahi
)

//SPA
//SINGLE BASE APP, ES UNA APLICACIÓN CON UN UNICO INDEX HTML, NOSOTROS IDENTIFICAMOS UN BUEN DIV, Y EN ESE DIV CARGAMOS TODO
//LO QUE TENGAMOS CON  
// RECT, TODOS HACEN DETECCION DE CAMBIOS, Y HAY QUE VER CADA UNO COMO LO HACE.
//TRIGGER: EVENTO EL CUAL INICIA UN PROCESO DE RENDER, ALGO QUE INICIE LA ACCIÓN DE RENDER, EJEMPLO UN BOTON.
//Estado es otro tigger, una llamada a una Api tambien es un trigger. Entonces nosotros tenemos que entender que hay 2 tipos de trigger
//El inicial! Es el silbato inicial de todo el partido. cuando nosotros tenemos un compoenten, ese componente se va a montar
//va dar el inicio.
//Re render. hace un cambio y vuelve a renderizar, un boton, llamada single, una api, algo que ya esta montado pero ahora es renderizarlo de nuevo.

//PROCESO DE RENDER EN REACT! REACT ES DIFERENTE, REACT TRABAJA CON UN DOM Y UN DOM VIRTUAL.
//REACT ESCRIBE Y RENDERIZA, EL DOM VIRTUAL ES UNA COPIA DEL DOM PERO CON LOS CAMBIOS QUE DESPUES SE RENDERIZAN.
//Un componente en react se escribe como una función.
//function dashboard() { return (Aqui devolvemos html)}, el famoso render una funcion ejecitada. Ejecutar la función.

//¿Que es un commit dentro de react? Un commit es cuando react aplica un cambio del Dom virtual al Dom real, es el proceso de aplicar cualquier cambio
//Aplicado del Dom virtual al Dom real.

//El componente root de nuestra aplicación es App 

//jsx es la capacidad de tener html con js, como sabemos cual puede tener jsx o tsx.