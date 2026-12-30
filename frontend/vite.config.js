// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     port: 5173,
//   },
// });





import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Port 5173 नै रहन्छ
    proxy: {
      '/uploads': 'http://localhost:5002', // /uploads को request 5002 मा पठाउँछ
      '/api': 'http://localhost:5002'      // /api को request 5002 मा पठाउँछ
    }
  }
});