package components.lamda;

import java.sql.Date;
import java.text.SimpleDateFormat;
import java.util.function.BiConsumer;
import java.util.function.Consumer;

public class EjemploConsumer {

    public static void main(String args){
        
        //Consumer es una expresion lambda del tipo generico
        Consumer<String> consumidor = saludo -> {
            System.out.println(saludo);
        }; //En una expresión lambda normalmente no se dejan las llaves, pero las llavez podrian seguir ahi

        //Y estos tipos pueden ser de cualquier tipo, no es necesario un solo tipo!.
        Consumer<Date> consumidorDeFechas = fecha -> {
            SimpleDateFormat formato =  new SimpleDateFormat("yyyy-MM-dd");
            System.out.println(formato.format(fecha));
        }; //No olvidemos siempre que en java todo lleva ;


        //Detras de ecenas una expresion lambda se traduce a una expresión funcional.
        consumidorDeFechas.accept(new Date(0));


        //Ahora tenemos un ejemplo que podemos utilizar de BiConsumer

        BiConsumer<String, Integer> consumidorBi = (nombre, edad) -> {
            System.out.println(nombre + " tiene " + edad + " años");
        };

        consumidorBi.accept("Jahir", 7);


        //Ahora aqui podemos ver otra implementación que podemos realizar que tambien funciona:
        //Es la forma corta que se recomienda para funciones de una sola instrucción.
        BiConsumer<String, Integer> consumidorBi2 = (nombre, edad) -> System.out.println(nombre + " tiene" + edad + " años.");

        consumidorBi2.accept("Jahir", 3);

        //Y esta mamada tambien se puede simplificar aun mas de lo que ya esta simplificado.



    }
}
