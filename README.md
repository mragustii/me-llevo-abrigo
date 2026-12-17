# ¿Me llevo abrigo?

Compara la temperatura actual de tu ciudad de origen y de tu destino para decidir si te conviene llevar abrigo.

## Planificación del proyecto


| Apartado | Descripción |
| --- | --- |
| **Temática** | Comparador de temperaturas actuales para viajeros. |
| **Objetivo** | Comparar la temperatura actual de dos ciudades y mostrar un aviso de abrigo si la temperatura del destino está por debajo del límite indicado por el usuario. |
| **Público objetivo** | Personas que preparan una escapada o un desplazamiento y quieren saber qué temperatura hace en su destino para decidir qué ropa llevar. |
| **Alcance** | Internacional, limitado a 15 ciudades europeas. La web compara la temperatura actual de dos ciudades de la lista y muestra los resultados en grados Celsius. |
| **Logo del sitio** | <img src="assets/logo.svg" alt="Logo de ¿Me llevo abrigo?" width="60"> [Logo de ¿Me llevo abrigo?](assets/logo.svg)||   
| **Paleta de colores** | Azul noche `#18334A`, azul hielo `#DCECF5`, terracota `#C65D3B` y blanco cálido `#FAF8F4`. |
| **Nombre y URL de la API externa** | [Open-Meteo · Weather Forecast API](https://open-meteo.com/en/docs). La web usa `https://api.open-meteo.com/v1/forecast` para consultar la temperatura actual. |
| **Tipografía principal** | Arial para los títulos, con una alternativa genérica sans serif. El H1 se adapta entre `1.5rem` y `2.5rem` (24–40 px con la configuración habitual). Los H2 usan `1.5rem` (24 px). |
| **Tipografía secundaria** | `system-ui` para los párrafos y el texto general, con una alternativa genérica sans serif. El tamaño base es `1rem` (16 px con la configuración habitual). |
| **Repositorio GitHub** | https://github.com/mragustii/me-llevo-abrigo |
| **Despliegue Vercel** | https://me-llevo-abrigo.vercel.app/ |

Las ciudades disponibles son Ámsterdam, Barcelona, Berlín, Bruselas, Dublín, Lisboa, Londres, Madrid, Milán, París, Praga, Roma, Sevilla, Valencia y Viena.



## Bocetos

### Versión móvil

![Boceto móvil con el formulario encima de los resultados](assets/DIB02-movil.png)

### Versión de escritorio

![Boceto de escritorio con el formulario a la izquierda y los resultados a la derecha](assets/DIB03-escritorio.png)

## Cómo funciona

1. El usuario elige la ciudad de origen en un desplegable y empieza a escribir el nombre de la ciudad de destino. Las sugerencias se actualizan debajo del campo mientras escribe y puede pulsar una para seleccionarla.
2. Introduce en grados Celsius la temperatura por debajo de la cual se pondría abrigo.
3. Al pulsar **Comparar**, la web consulta Open-Meteo y muestra las dos temperaturas en la tabla. Durante la consulta aparece un mensaje de carga. Si falla, se muestra un aviso de error.
4. Si la temperatura del destino es inferior al límite indicado, aparece un aviso para llevar abrigo. Por ejemplo, si el límite es de 15 °C y en el destino hace 9 °C, la web muestra «¡Llévate abrigo!».
5. El usuario puede ocultar el formulario para consultar los resultados y volver a mostrarlo para cambiar las ciudades. También puede alternar entre modo claro y oscuro.

En escritorio, el formulario y los resultados aparecen uno al lado del otro. En móvil, los resultados quedan debajo del formulario. El menú de la cabecera enlaza con las dos secciones.

## Capturas

### Comparación en escritorio

El formulario y la tabla se muestran en dos columnas. Debajo de la tabla aparece el aviso de abrigo.

![Comparación de temperaturas y aviso de abrigo en escritorio](assets/captura-escritorio.png)

### Diseño móvil

El formulario y los resultados se apilan en una columna.

![Cabecera y formulario en la versión móvil](assets/captura-movil.png)

![Formulario y tabla de resultados en la versión móvil](<assets/captura-movil(2).png>)

### Búsqueda de destinos

Al escribir «par» en el campo Ciudad de destino, aparece París como sugerencia.

![París aparece como sugerencia debajo del campo de destino](assets/captura-filtro.png)

### Formulario plegado

Al pulsar **Ocultar formulario**, los resultados siguen visibles. El botón **Mostrar formulario** permite volver a ver los campos.

![Resultados visibles con el formulario plegado](assets/captura-formulario-plegado.png)

### Modo oscuro

El botón **Modo oscuro** cambia los colores de la página. Al pulsarlo de nuevo, se recupera el modo claro.

![Formulario y resultados con el modo oscuro activado](assets/captura-modo-oscuro.png)

### Menú de navegación resaltado

Los enlaces **Comparar** y **Resultados** llevan al formulario y a la tabla dentro de la misma página. Al abrir la web, **Comparar** aparece resaltado. Al pulsar **Resultados**, el fondo azul pasa a ese enlace para indicar la sección a la que has ido.

La cabecera usa `position: sticky`. Esto hace que se quede pegada a la parte superior de la pantalla cuando bajas por la página. Así, puedes ver el enlace **Resultados** resaltado mientras consultas la tabla y volver al formulario desde el menú.

![Enlace Resultados resaltado en el menú de navegación](assets/captura-menu.png)

![Cabecera visible al bajar hasta los resultados](<assets/captura-menu(2).png>)



## Declaración transparente de IA

He utilizado ChatGPT para generar ideas sobre la estructura y el diseño de la web. También lo he usado para resolver dudas de HTML, CSS y JavaScript, y para revisar la ortografía y la redacción del README.

En algunas partes más difíciles, he usado ChatGPT para generar, entender y revisar fragmentos de código. Por ejemplo, me ayudó a gestionar los errores de la consulta a Open-Meteo, a hacer que el buscador encuentre «París» aunque se escriba «paris» sin tilde y a mostrar las sugerencias debajo del campo de destino.

