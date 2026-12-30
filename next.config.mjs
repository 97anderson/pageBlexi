/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
        pathname: "/**",
      },
    ],
  },
  // La portada es una página ya armada (public/inicio.html). La anterior sigue
  // en src/app/page.tsx: para volver a ella basta quitar la primera regla.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/inicio.html" },
        { source: "/entrar", destination: "/entrar.html" },
      ],
    };
  },
  async redirects() {
    return [
      { source: "/cartica", destination: "https://micartica.com/", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        // La carpeta lleva la versión en el nombre: nunca cambia de contenido.
        source: "/pagina/:ruta*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
