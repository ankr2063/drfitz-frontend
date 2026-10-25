/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Load nodemailer from node_modules at runtime instead of bundling it
    serverComponentsExternalPackages: ['nodemailer'],
  },
}

module.exports = nextConfig
