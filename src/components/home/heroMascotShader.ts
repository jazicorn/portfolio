/**
 * Approved Figma mascot swatch palette expressed as normalized RGB tuples
 * for the Hero WebGL iridescence shader.
 */
export const HERO_SHADER_PALETTE = {
  sakura: [0.957, 0.761, 0.843] as const,
  sky: [0.733, 0.847, 0.949] as const,
  lilac: [0.831, 0.773, 0.933] as const,
} as const;

export const HERO_MASCOT_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Gentle living surface breath concentrated away from edges
    float radial = length(uv - vec2(0.5));
    float centerMask = smoothstep(0.55, 0.05, radial);
    float breath = sin(uTime * 1.65 + uv.y * 2.4) * 0.018 * centerMask;
    float pointerWave = dot(uv - 0.5, uPointer) * 0.045 * centerMask;

    pos.z += breath + pointerWave;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const HERO_MASCOT_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uSakura;
  uniform vec3 uSky;
  uniform vec3 uLilac;

  varying vec2 vUv;

  void main() {
    vec2 centered = vUv - vec2(0.5);
    float dist = length(centered);

    // Subtle pointer-reactive UV parallax inside the vinyl silhouette
    vec2 parallaxUv = vUv + uPointer * 0.008 * smoothstep(0.5, 0.0, dist);
    vec4 texel = texture2D(uTexture, clamp(parallaxUv, 0.002, 0.998));

    // Identify mascot silhouette vs pure white studio backdrop
    float luminance = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
    float subjectMask = smoothstep(0.975, 0.90, luminance);

    // Tactile diagonal vinyl specular sweep driven by pointer and slow breath
    vec2 lightDir = normalize(vec2(0.55 + uPointer.x * 0.45, 0.75 + uPointer.y * 0.35));
    float sweepCoord = dot(centered, lightDir) - sin(uTime * 0.9) * 0.12;
    float sheenBand = smoothstep(0.22, 0.0, abs(sweepCoord - 0.04));

    // Whisper-pastel iridescent shift across Sakura, Sky, and Lilac
    float phase = clamp(vUv.x * 0.65 + vUv.y * 0.35 + uPointer.x * 0.25, 0.0, 1.0);
    vec3 irid = mix(uSakura, uSky, smoothstep(0.0, 0.55, phase));
    irid = mix(irid, uLilac, smoothstep(0.45, 1.0, phase));

    vec3 color = texel.rgb;
    color = mix(color, mix(color, irid, 0.22) + vec3(0.065), sheenBand * subjectMask * 0.55);

    // Crisp 1px architectural aperture halo ring behind mascot on white ground
    float ringRadius = 0.455 + sin(uTime * 1.65) * 0.004;
    float ringBand = 1.0 - smoothstep(0.0015, 0.0045, abs(dist - ringRadius));
    vec3 ringColor = mix(vec3(0.86, 0.86, 0.88), irid, 0.32);
    float backgroundMask = (1.0 - subjectMask) * smoothstep(0.5, 0.46, dist);
    color = mix(color, ringColor, ringBand * backgroundMask * 0.65);

    // Softly feather outer corners into transparent alpha so frame stays seamless on canvas
    float edgeAlpha = smoothstep(0.5, 0.465, max(abs(centered.x), abs(centered.y)));

    gl_FragColor = vec4(color, edgeAlpha);
  }
`;
