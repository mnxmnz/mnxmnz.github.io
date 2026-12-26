import type { IGatsbyImageData } from 'gatsby-plugin-image';

// GatsbyImage는 화면이 뜬 뒤에야 흐린 이미지를 넣어서, 그동안 빈 상자가 보이지 않게 배경으로 먼저 깐다.
export function getPlaceholderStyle({ placeholder }: IGatsbyImageData) {
  return {
    background: `url(${placeholder?.fallback ?? ''}) center / cover padding-box`,
  };
}
