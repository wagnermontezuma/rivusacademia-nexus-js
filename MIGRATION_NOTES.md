# Migração para Next.js 14 + Tailwind + TypeScript + shadcn/ui + Deploy na Vessel

## Visão Geral

Este documento descreve as etapas realizadas para migrar o projeto Rivus Academia de uma aplicação Vite/React para Next.js 14 com Tailwind CSS, TypeScript, shadcn/ui e configuração para deploy na Vessel.

## Tecnologias Implementadas

1. **Next.js 14** - Framework React com App Router
2. **React 18** - Biblioteca de interface do usuário
3. **TypeScript** - Tipagem estática com modo estrito
4. **Tailwind CSS** - Framework CSS utilitário
5. **shadcn/ui** - Componentes UI acessíveis e customizáveis
6. **Docker** - Containerização para deploy
7. **Vessel** - Plataforma de deploy

## Estrutura de Pastas Atualizada

```
.
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout raiz
│   ├── page.tsx           # Página inicial
│   └── api/               # Rotas API (opcional)
├── components/            # Componentes da aplicação
├── lib/                   # Funções utilitárias
│   └── utils.ts           # Funções auxiliares
├── styles/                # Arquivos CSS globais
│   └── globals.css        # Estilos globais e Tailwind
├── public/                # Arquivos estáticos
├── Dockerfile             # Configuração do Docker
├── vessel.json            # Configuração para deploy na Vessel
├── tailwind.config.js     # Configuração do Tailwind CSS
├── postcss.config.js      # Configuração do PostCSS
├── components.json        # Configuração do shadcn/ui
├── tsconfig.json          # Configuração do TypeScript
└── package.json           # Dependências e scripts
```

## Comandos de Instalação

### npm
```bash
npm install
```

### yarn
```bash
yarn install
```

### pnpm
```bash
pnpm install
```

## Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter

## Componentes shadcn/ui

Para adicionar novos componentes shadcn/ui:
```bash
npx shadcn@latest add button
```

## Deploy na Vessel

O projeto está configurado para deploy na Vessel com o arquivo `vessel.json`:
```json
{
  "name": "rivus-academia",
  "build": {
    "command": "next build",
    "output": ".next"
  },
  "deploy": {
    "command": "next start",
    "port": 3000
  },
  "env": {
    "NODE_ENV": "production",
    "NEXT_PUBLIC_SITE_URL": "https://rivus-academia.example.com"
  }
}
```

## Docker

O Dockerfile está configurado para builds otimizadas em produção usando a funcionalidade de output tracing do Next.js.

## Verificação Local

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Acesse http://localhost:3000 no seu navegador

4. Verifique se todos os componentes estão funcionando corretamente

5. Execute o build de produção:
   ```bash
   npm run build
   ```

6. Inicie o servidor de produção localmente:
   ```bash
   npm run start
   ```

7. Acesse http://localhost:3000 para verificar o build de produção

## Próximos Passos

1. Adicionar componentes shadcn/ui conforme necessário
2. Implementar funcionalidades adicionais
3. Configurar variáveis de ambiente para diferentes ambientes
4. Adicionar testes unitários e de integração
5. Configurar CI/CD para deploy automatizado