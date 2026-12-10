/*
  GLSL fields for DitherShader (lib/dither). Each returns a tone from 0
  (paper) to 1 (ink) for one cell; the engine snaps it to the Bayer matrix.
  `hash21`, `snoise` and `fbm` come from the engine.
*/

/**
 * Hero: stacked signal lines, like a pulsar plot read left to right. The
 * front lines sit low and hide the ones behind them; a bump of activity
 * swells where `signalPeak` says, and the whole plot drifts slowly.
 */
export const SIGNAL_FIELD = `
float field(vec2 uv, vec2 res, float t) {
  float aspect = res.x / res.y;
  float x = uv.x * aspect;
  float tone = 0.0;
  const int LINES = 12;
  for (int i = 0; i < LINES; i++) {
    float fi = float(i);
    float depth = fi / float(LINES - 1);
    float base = 0.06 + depth * 0.6;
    // Activity is strongest around the peak and fades towards the edges.
    float env = exp(-pow((uv.x - signalPeak) * 1.9, 2.0));
    float n = fbm(vec2(x * 1.15 + fi * 3.7, fi * 0.9 + t * 0.07));
    float ripple = 0.5 + 0.5 * sin(x * 6.0 + fi * 1.3 - t * 0.5);
    float y = base + env * (n * 0.26 + ripple * 0.02) - 0.03;
    float d = uv.y - y;
    float fade = 1.0 - depth * 0.6;
    // The line itself, a cell or two thick.
    float line = exp(-abs(d) * res.y * 0.32) * fade * (0.62 + 0.45 * env);
    tone = max(tone, line);
    // Below this ridge nothing further back shows: a faint body instead.
    if (d < 0.0) {
      tone = max(tone, (0.05 + 0.12 * exp(d * res.y * 0.06)) * fade);
      break;
    }
  }
  return tone;
}
`;

/**
 * The peep's panel: a slow breathing glow behind the head over a light
 * floor of dots that thickens towards the bottom edge.
 */
export const PANEL_FIELD = `
float field(vec2 uv, vec2 res, float t) {
  float aspect = res.x / res.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.66);
  float breathe = 0.9 + 0.1 * sin(t * 0.9);
  float halo = exp(-dot(p, p) * 5.5 / breathe) * 0.58;
  float grain = (fbm(uv * vec2(3.0, 4.0) + vec2(t * 0.03, -t * 0.02)) - 0.5) * 0.18;
  float floor_ = pow(1.0 - uv.y, 2.6) * 0.42;
  return clamp(max(halo, floor_) + grain, 0.0, 1.0);
}
`;

