# ¿Me llevo abrigo?

Compara el tiempo actual de tu ciudad de salida y de tu destino para decidir qué ropa llevar si viajas hoy.

## DIB01 · Planificación del proyecto

| | |
| --- | --- |
| **Temática** | Comparador del tiempo actual para viajeros. |
| **Objetivo** | Comparar el tiempo actual entre una ciudad de origen y un destino. El usuario elige las ciudades de una lista e indica por debajo de qué temperatura se pondría abrigo. Si en el destino hace más frío que ese límite, la web muestra un aviso. |
| **Público objetivo** | Personas que preparan una escapada o un desplazamiento y quieren saber qué tiempo hace en su destino. |
| **Alcance** | Comparación entre dos ciudades elegidas de una lista predefinida. La lista concreta está pendiente de confirmar. |
| **Nombre del sitio** | ¿Me llevo abrigo? |
| **Logo del sitio** | [Logo de ¿Me llevo abrigo?](assets/logo.png) |
| **Paleta de colores** | Azul noche `#18334A`, azul hielo `#DCECF5`, terracota `#C65D3B` y blanco cálido `#FAF8F4`. |
| **Nombre y URL de la API externa** | [OpenWeatherMap · Current Weather Data](https://openweathermap.org/api/current). Endpoint `https://api.openweathermap.org/data/2.5/weather`. |
| **Tipografía principal** | Pendiente de elegir. Se utilizará para los títulos. |
| **Tipografía secundaria** | Pendiente de elegir. El texto general tendrá un tamaño de `1rem` (16 px). |
| **Repositorio GitHub** | [¿Me llevo abrigo? en GitHub](https://github.com/mragustii/me-llevo-abrigo) |
| **Despliegue Vercel** | Pendiente de publicar. |

## Bocetos

### DIB02 · Versión móvil

![Boceto móvil con el formulario encima de los resultados](assets/DIB02-movil.png)

### DIB03 · Versión de escritorio

![Boceto de escritorio con el formulario a la izquierda y los resultados a la derecha](assets/DIB03-escritorio.png)

## Cómo funcionará

1. El usuario elegirá la ciudad de origen y el destino en dos desplegables.
2. Escribirá en grados Celsius la temperatura por debajo de la cual se pondría abrigo.
3. Al pulsar **Comparar**, la web consultará el tiempo actual de ambas ciudades y mostrará sus temperaturas en una tabla.
4. Si la temperatura del destino está por debajo del límite indicado, aparecerá un aviso. Por ejemplo, con un límite de 15 °C y una temperatura de 9 °C en el destino, se mostrará «En tu destino hace 9 °C. ¡Llévate abrigo!».
5. Durante la consulta se mostrará un aviso de carga. Si falla, aparecerá un mensaje de error.

La página también tendrá un botón para plegar el panel de selección y otro para cambiar entre modo claro y oscuro.

## Capturas

Pendientes de añadir cuando la web esté funcionando.

## Declaración transparente de IA

