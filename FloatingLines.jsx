import { useEffect, useRef } from "react";
import {
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  PlaneGeometry,
  ShaderMaterial,
  Mesh,
  Vector3
} from "three";
import "./FloatingLines.css";

const vertexShader = `
void main() {
  gl_Position = vec4(position, 1.0);
}
`;

const fragmentShader = `
precision highp float;

uniform float iTime;
uniform vec2 iResolution;

void main() {
  vec2 uv = gl_FragCoord.xy / iResolution.xy;
  uv = uv * 2.0 - 1.0;

  float wave = sin(uv.x * 5.0 + iTime) * 0.2;
  float y = uv.y + wave;

  float line = smoothstep(0.02, 0.0, abs(y));

  vec3 color = vec3(0.2, 0.5, 1.0) * line;

  gl_FragColor = vec4(color, 1.0);
}
`;

export default function FloatingLines() {
  const ref = useRef();

  useEffect(() => {
    const container = ref.current;

    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new WebGLRenderer();
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const geometry = new PlaneGeometry(2, 2);

    const uniforms = {
      iTime: { value: 0 },
      iResolution: {
        value: new Vector3(
          container.clientWidth,
          container.clientHeight,
          1
        )
      }
    };

    const material = new ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader
    });

    const mesh = new Mesh(geometry, material);
    scene.add(mesh);

    let frameId;

    const animate = (time) => {
      uniforms.iTime.value = time * 0.001;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="floating-lines-container" />;
}
