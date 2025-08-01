/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      remotePatterns: [
        {
          protocol: "https",
          hostname: "images.unsplash.com",
        },
      ],
    },
 

    distDir: "build", // Optional: keep if you want custom build output dir
  };

  module.exports = nextConfig;
