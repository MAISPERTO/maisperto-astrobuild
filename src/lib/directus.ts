// src/lib/directus.ts

import { createDirectus, rest } from '@directus/sdk';

// A URL é lida da variável de ambiente
const url = import.meta.env.PUBLIC_DIRECTUS_URL;

if (!url) {
    // Isso é crucial para falhar no build se a URL não estiver definida
    console.error("ERRO CRÍTICO: PUBLIC_DIRECTUS_URL não está definida.");
    throw new Error("PUBLIC_DIRECTUS_URL é obrigatória para a conexão com o Directus.");
}

// 1. Instancia o cliente. 
// 2. Utiliza apenas o módulo 'rest' para acesso de leitura pública.
export const directus = createDirectus(url).with(rest());