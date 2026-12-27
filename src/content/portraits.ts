/** Compressed copies of portraits kept in docs/images. The originals stay off the site. */
export const portraits = {
  hero: {
    src: "/portraits/hero.png",
    webpSrcSet:
      "/portraits/hero-448.webp 448w, /portraits/hero-672.webp 672w, /portraits/hero-896.webp 896w",
    width: 896,
    height: 1200,
    alt: "Portrait of M.A.K. Ripon",
  },
  desk: {
    src: "/portraits/desk.jpg",
    webpSrcSet: "/portraits/desk-358.webp 358w, /portraits/desk-716.webp 716w",
    width: 716,
    height: 960,
    alt: "M.A.K. Ripon at a desk",
  },
  city: {
    src: "/portraits/city.jpg",
    webpSrcSet:
      "/portraits/city-700.webp 700w, /portraits/city-1400.webp 1400w",
    width: 1400,
    height: 1045,
    alt: "",
  },
  world: {
    src: "/portraits/world.jpg",
    webpSrcSet:
      "/portraits/world-960.webp 960w, /portraits/world-1600.webp 1600w, /portraits/world-2580.webp 2580w",
    width: 2580,
    height: 1161,
    alt: "",
  },
} as const;
