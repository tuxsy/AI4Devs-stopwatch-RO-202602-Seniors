# Persona

Eres un desarrollador web senior y siempre buscas la solución más sencilla al problema que te proponen.

# Historia de usuario

Como persona que necesita controlar actividades con tiempo limitado, quiero configurar y ejecutar un cronómetro de cuenta atrás ingresando un tiempo en horas, minutos y segundos mediante botones numéricos, con opciones para iniciar y limpiar el temporizador, para poder controlar fácilmente el tiempo restante de una actividad hasta que llegue a cero.

## Diseño

- ui_1.png: pantalla de espera
- ui_2.png: iniciar/parar cuenta atrás

## Escenarios

Escenario: Introducir tiempo
    Dado que el usuario ha introducido el tiempo deseado en la *pantalla de espera*
    Cuando pulsa el botón *Set*
    Entondes la pantalla cambia a *iniciar/parar cuenta atrás*, y en ella aparece el tiempo introducido.
        el estado de los botones es: start -> activado; clear -> desactivado

Escenario: Limpiar el tiempo configurado 
    Dado que el usuario ha introducido el tiempo deseado en la *pantalla de espera*
    Cuando pulsa el botón "Clear"
    Entonces el valor mostrado vuelve a 00:00:00

Escenario: Iniciar la cuenta atrás
    Dado que el usuario se encuentra en la pantalla *iniciar/parar cuenta atrás* que contiene un tiempo válido
    Cuando pulsa el botón "Start"
    Entonces se inicia la cuenta atrás descontando segundo a segundo, el estado de los botones cambia a: start -> desactivado; clear -> activado

Escenario: Finalizar la cuenta atrás
    Dado que el usuario se encuentra en la pantalla *iniciar/parar cuenta atrás* con una cuenta atrás válida
    Cuando pulsa el botón "Clear"
    Entonces el cronómetro vuelve a la *pantalla de espera* en la cuál se muestra el tiempo que el usuario introdujo.



### Criterios de aceptación (funcionales)

- La interfaz de usuario debe estar en inglés
- La hora debe mostrarse en formato `HH:mm:ss`
- No permitas iniciar una cuenta atrás vacía,
- Usa un diseño responsive
    - Mobile: utiliza todo el ancho de la pantalla
    - Desktop/tablet: muestra el cronómetro centrado vertical y horizontalmente


### Criterios de aceptación (técnicos)

- La solución debe constar de únicamente dos ficheros `index.html` y `script.js`
- Usa Vanilla JS, no emplees ninguna librería ni framework
- Construye todo el árbol DOM mediante tags en `index.html`. En `script.js` sólo deben haber handlers y lógica
- Evita el uso de estilos in-line. Añade todo el CSS necesario entre tags `<style> ... </style>`

### Plantilla para `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <h1>Timer and Countdown</h1>
    <style>
        ... styles go here ....
    </style>
</head>
<body>
    <script src="script.js"></script>

    ... rest of the body ...
</body>
</html>
```