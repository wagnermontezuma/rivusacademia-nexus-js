# Rivus Academia - Next.js 14 Migration

Este projeto foi migrado de uma aplicação Vite/React para Next.js 14 com Tailwind CSS, TypeScript, shadcn/ui e configuração para deploy na Vessel.

## Tecnologias

- [Next.js 14](https://nextjs.org/) - Framework React com App Router
- [React 18](https://reactjs.org/) - Biblioteca de interface do usuário
- [TypeScript](https://www.typescriptlang.org/) - Tipagem estática
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utilitário
- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI acessíveis
- [Docker](https://www.docker.com/) - Containerização
- [Vessel](https://vessel.dev/) - Plataforma de deploy

## Estrutura do Projeto

```
.
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout raiz
│   └── page.tsx           # Página inicial
├── components/            # Componentes da aplicação
├── lib/                   # Funções utilitárias
├── styles/                # Arquivos CSS globais
├── public/                # Arquivos estáticos
├── Dockerfile             # Configuração do Docker
├── vessel.json            # Configuração para deploy na Vessel
└── ...
```

## Instalação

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

## Desenvolvimento

Iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

## Build e Deploy

### Build de produção
```bash
npm run build
```

### Iniciar servidor de produção localmente
```bash
npm run start
```

### Deploy na Vessel

O projeto está configurado para deploy na Vessel. Basta conectar o repositório à sua conta da Vessel e fazer o deploy.

### Docker

Construir a imagem Docker:
```bash
docker build -t rivus-academia .
```

Rodar o container:
```bash
docker run -p 3000:3000 rivus-academia
```

## Componentes shadcn/ui

Para adicionar novos componentes shadcn/ui:
```bash
npx shadcn@latest add button
```

## Estrutura de Cores

O projeto utiliza uma paleta de cores personalizada definida no `tailwind.config.js`:

- `rivus-orange`: #FF4D00
- `rivus-orange-hover`: #E64400
- `rivus-dark`: #1A1A1A
- `rivus-grey`: #2D2D2D
- `rivus-text-light`: #F0F0F0
- `rivus-text-muted`: #AAAAAA

## Fontes

O projeto utiliza a fonte Poppins através do Tailwind CSS.

## Verificação

Consulte o arquivo [CHECKLIST_VERIFICACAO.md](CHECKLIST_VERIFICACAO.md) para garantir que todas as partes da aplicação estão funcionando corretamente.

## Documentação de Migração

Para detalhes sobre o processo de migração, consulte [MIGRATION_NOTES.md](MIGRATION_NOTES.md).