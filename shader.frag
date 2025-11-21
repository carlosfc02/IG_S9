#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
    vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution) / u_resolution.y;
    vec3 col = vec3(0);

    for(float i = 1.0; i < 10.0; i++){
        p += vec2(sin(i * p.y + u_time), cos(i * p.x + u_time)) * 0.3;
        

        col += vec3(sin(u_time + length(p) * 3.0 + vec3(0, 4, 4)));
    }
    gl_FragColor = vec4(col * 0.1 + 0.2, 1.0);

}