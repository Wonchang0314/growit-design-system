type TypographyToken = {
  weight: string;
  size: string;
  lineHeight: string;
  letterSpacing: string;
};

export function typography(token: TypographyToken) {
  return {
    fontWeight: token.weight,
    fontSize: token.size,
    lineHeight: token.lineHeight,
    letterSpacing: token.letterSpacing,
  };
}
