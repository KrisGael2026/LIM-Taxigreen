import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Envuelve cada navegación de <Link> en document.startViewTransition.
    // Necesario para que <ViewTransition> reaccione a los transition types.
    viewTransition: true,
  },
};

export default nextConfig;
