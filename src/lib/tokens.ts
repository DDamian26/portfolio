import tokensCss from '../styles/tokens.css?raw';

/** Reads a colour token from tokens.css, for places CSS cannot reach (theme-color, the web manifest). */
export function token(name: string): string {
  const m = tokensCss.match(new RegExp(`--${name}:\\s*([^;]+);`));
  if (!m?.[1]) throw new Error(`Token --${name} not found in tokens.css`);
  return m[1].trim();
}
