> # Importante:
> ## **Ejercicio hecho con IA y  ChatGPT**

# Requerimientos de la Aplicación

Debes desarrollar una aplicación utilizando la **API de Rick and Morty**.  
Recuerda **realizar commits cada 20 minutos** y emplear los **Hooks de React** vistos en clase.

---

## 1. Buscador de episodios (1 punto)

La aplicación debe incluir un buscador que permita encontrar episodios filtrando por **nombre** (`filter by name`).  

- Los resultados deben mostrar únicamente los episodios cuyo título coincida con el texto introducido por el usuario.  
- Ejemplo:  
  [https://rickandmortyapi.com/api/episode/?name=textodebusqueda](https://rickandmortyapi.com/api/episode/?name=textodebusqueda)

---

## 2. Listado de personajes de un episodio (2,5 puntos)

- Una vez mostrados los episodios, el usuario podrá hacer clic en uno de ellos.  
- Al seleccionar un episodio, la aplicación deberá mostrar un listado de los **personajes** que aparecen en dicho episodio.

---

## 3. Navegación entre personajes y episodios (2,5 puntos)

- Después de mostrar el listado de personajes, el usuario podrá clicar sobre cualquiera de ellos.  
- Al seleccionar un personaje:  
  - Se deberá cargar, dentro del mismo componente anterior, un listado de otros **episodios** en los que dicho personaje ha aparecido.  
  - El usuario podrá volver a seleccionar un episodio de esa lista para ver sus personajes, repitiendo el ciclo de forma indefinida.

---

## 4. Filtro de número de resultados (1 punto)

- El buscador debe incluir un **desplegable** que permita limitar la cantidad de resultados mostrados.  
- Valores permitidos: `3`, `5` y `10`.  
- Este filtro debe aplicarse a ambos listados (**episodios** y **personajes**).

---

## 5. Información mínima y ventana flotante (1 + 2 puntos)

Cada elemento mostrado en los listados debe incluir, como mínimo:  

- **Nombre**  
- **Imagen**  

Además, al pasar el ratón por encima (`onMouseOver`):  

- Debe aparecer una **ventana flotante** con información más detallada (1 punto).  
- Esta ventana debe seguir la **posición del ratón**, hasta que se pase por encima de otro elemento (2 puntos).  
- El comportamiento debe replicar el estilo del ejemplo:  
  [https://codepen.io/OscarGarcia/pen/wGYwRy](https://codepen.io/OscarGarcia/pen/wGYwRy)


