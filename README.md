## 🌌 Shader Generativo: Deep Cyber Fluid
Este repositorio contiene un Fragment Shader procedural optimizado para ser ejecutado en el [editor de The Book of Shaders](http://editor.thebookofshaders.com), y es una versión de Tiny Code (< 512 bytes). Esta versión utiliza un bucle de 10 iteraciones para generar patrones de interferencia de alta densidad con una estética oscura y "cyberpunk", inspirado en el inicio del videojuego Balatro.

<img src="balatro.gif" width="250" alt="Shader Preview">


## Autor
[![GitHub](https://img.shields.io/badge/GitHub-Carlos%20Falcón-red?style=flat-square&logo=github)](https://github.com/carlosfc02)




## 📄 Descripción
El shader genera una animación fluida en tiempo real sin utilizar texturas externas. Al aumentar las iteraciones de deformación, el resultado visual simula un líquido viscoso o metal fundido en movimiento.

Estética: Oscura, viscosa y de alta complejidad.

Paleta: Bicromática (Rojo vs. Cian) sobre fondo oscuro.

## ⚙️ Cómo funciona

Normalización: Centra las coordenadas (0,0) y corrige la proporción de la pantalla.

Bucle (i < 10.0): Se deforma el espacio 9 veces consecutivas. Cada vuelta dobla las coordenadas basándose en funciones senoidales de la posición anterior. Al usar 10 iteraciones, se consiguen remolinos finos y detallados.

Coloreado: Se acumula el color usando un desfase vec3(0, 4, 4), separando el canal Rojo de los canales Verde/Azul (que forman Cian).

Post-proceso: Se reduce el brillo (* 0.1) y se añade una base gris (+ 0.2) para lograr ese acabado de "modo oscuro".

## 🖼️ Animación en GIF
![Shader](/shader.gif)

## 💻 Código Fuente
Listo para copiar y pegar en The Book of Shaders Editor:



```glsl
#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
    // Coordenadas centradas
    vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution) / u_resolution.y;
    vec3 col = vec3(0);

    // Bucle de 10 iteraciones para mayor complejidad
    for(float i = 1.0; i < 10.0; i++){
        p += vec2(sin(i * p.y + u_time), cos(i * p.x + u_time)) * 0.3;
        
        // Acumulación de color (Rojo vs Cian)
        col += vec3(sin(u_time + length(p) * 3.0 + vec3(0, 4, 4)));
    }
    
    // Salida oscura y contrastada
    gl_FragColor = vec4(col * 0.1 + 0.2, 1.0);
}
```


