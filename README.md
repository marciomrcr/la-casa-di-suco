# La Casa di Suco - Landing Page

Uma landing page one-page mobile-first para "La Casa di Suco" - casa de sucos naturais com sabores de frutas do Pará e frutas tropicais brasileiras.

## 🍹 Sobre o Projeto

Landing page de alto impacto e otimizada para conversão, desenvolvida com foco na experiência do usuário e performance. A página apresenta:

- **Sabores únicos**: Açaí, cupuaçu, caju, bacuri e outras frutas amazônicas
- **Entrega gratuita**: Região do Guamá, Belém/PA
- **Contato direto**: WhatsApp (91) 98141-0052
- **Ingredientes naturais**: Sem conservantes ou aditivos

## 🚀 Tecnologias Utilizadas

- **Next.js 15.5.6** - Framework React
- **React 19.1.0** - Biblioteca UI
- **TypeScript 5** - Tipagem estática
- **Tailwind CSS 4** - Estilização
- **Zod** - Validação de dados e schemas
- **Embla Carousel** - Carousels interativos
- **Lucide React** - Ícones

## 📱 Funcionalidades

### 🎠 Carousel Hero

- Autoloop de 4 segundos
- Navegação por toque/swipe
- Indicadores visuais
- Imagens otimizadas

### 🧪 Produtos

- Filtro por categorias (Pará, Tropicais, Cítricos)
- Cards responsivos com preços
- Pedido direto via WhatsApp
- Validação com Zod

### 💬 WhatsApp Integration

- Botão flutuante fixo
- Mensagens contextualizadas
- Links diretos nos produtos
- Formulário de contato integrado

### 🎨 UX/UI

- Design mobile-first
- Micro-interações suaves
- Acessibilidade (WCAG AA)
- Performance otimizada

## 🛠️ Instalação e Execução

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Passos

1. **Instale as dependências**

   ```bash
   npm install
   ```

2. **Execute o servidor de desenvolvimento**

   ```bash
   npm run dev
   ```

3. **Acesse no navegador**
   ```
   http://localhost:3000
   ```

## 📦 Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento (Turbopack)
- `npm run build` - Build de produção
- `npm run start` - Servidor de produção
- `npm run lint` - Verificação de código

## 🏗️ Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css          # Estilos globais
│   ├── layout.tsx          # Layout principal
│   └── page.tsx            # Página home
├── components/
│   ├── ui/                 # Componentes base
│   │   ├── button.tsx
│   │   ├── carousel.tsx
│   │   ├── product-card.tsx
│   │   └── ...
│   ├── sections/           # Seções da página
│   │   ├── hero.tsx
│   │   ├── products.tsx
│   │   ├── about.tsx
│   │   ├── testimonials.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   └── WhatsAppButton.tsx  # Botão WhatsApp
├── lib/
│   ├── schemas.ts          # Schemas Zod
│   ├── data.ts            # Dados dos produtos
│   └── utils.ts           # Utilitários
└── types/
    └── index.ts           # Tipos TypeScript
```

## 🎨 Design System

### Paleta de Cores

- **Primária**: `#FF6B35` (Laranja vibrante)
- **Secundária**: `#4CAF50` (Verde natural)
- **Accent**: `#FFC107` (Amarelo tropical)
- **Neutros**: Brancos e cinzas

### Tipografia

- **Headings**: Geist Sans Bold
- **Body**: Geist Sans Regular
- **Mobile**: 16px base, headings 24-32px
- **Desktop**: 18px base, headings 36-48px

### Breakpoints

- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+
- **Large**: 1280px+

## 📞 Informações de Contato

- **WhatsApp**: (91) 98141-0052
- **Entrega**: Gratuita no Guamá
- **Horário**: Segunda a Sábado, 8h às 18h

## 🚀 Deploy

### Vercel (Recomendado)

```bash
npm run build
vercel --prod
```

### Outras plataformas

```bash
npm run build
npm run start
```

## 🔧 Configurações Importantes

### Next.js Config

- Configurado para imagens do Unsplash
- Otimizações de performance ativadas

### TypeScript

- Tipagem estrita ativa
- Validação Zod integrada
- Nunca usar `any` - sempre tipos específicos

### SEO

- Meta tags otimizadas
- Open Graph configurado
- Schema.org para negócios locais

## 📈 Performance

- **Core Web Vitals** otimizados
- **Lazy loading** de imagens
- **Code splitting** automático
- **Bundle** otimizado

## ♿ Acessibilidade

- **WCAG AA** compliance
- **Navegação por teclado** completa
- **Screen readers** suportados
- **Contraste** adequado

## 📱 Responsividade

- **Mobile-first** design
- **Touch-friendly** interactions
- **Flexível** em todos os dispositivos
- **Performance** otimizada para mobile

---

**Desenvolvido com ❤️ para La Casa di Suco**
