import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Carrega variáveis de ambiente do nível do sistema ou arquivos .env
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // Polyfill para process.env.API_KEY funcionar no navegador
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    }
  };
});