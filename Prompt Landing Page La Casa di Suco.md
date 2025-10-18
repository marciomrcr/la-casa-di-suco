# Prompt: Landing Page La Casa di Suco

## Objetivo

Crie uma landing page one-page mobile-first para "La Casa di Suco" - uma casa de sucos naturais especializada em sabores de frutas do Pará e frutas tradicionais do Brasil. A página deve ser de alto impacto visual e otimizada para conversão.

## Requisitos Técnicos

### Stack Tecnológica

- **Framework**: Next.js 15.5.6
- **React**: 19.1.0
- **TypeScript**: Versão 5+ com tipagem estrita
- **Styling**: Tailwind CSS 4
- **Validação**: Zod para todos os schemas e validações
- **Carousel**: Embla Carousel com autoloop
- **Ícones**: Lucide React

### Regras de Tipagem TypeScript

- **NUNCA** use a tipagem `any` - desativa os benefícios do sistema de tipos
- Use tipos específicos ou genéricos quando necessário
- Para flexibilidade, use `unknown` com verificações de tipo
- Utilize `zod` para validação de dados e tipagem automática
- Evite `@ts-expect-error` - corrija os erros de tipagem adequadamente
- Defina esquemas Zod para melhor inferência de tipos

### Configurações Obrigatórias

```typescript
// next.config.ts - Configurar para imagens do Unsplash
images: {
  remotePatterns: [
    { protocol: "https", hostname: "images.unsplash.com" },
    { protocol: "https", hostname: "plus.unsplash.com" },
  ];
}
```

## Informações do Negócio

### Contato e Localização

- **WhatsApp**: (91) 98141-0052
- **Entrega Gratuita**: Região do Guamá (Belém/PA)
- **Especialidade**: Frutas do Pará + frutas tropicais brasileiras

### Produtos Principais

**Categoria Pará:**

- Açaí tradicional
- Cupuaçu refrescante
- Caju gelado
- Bacuri cremoso

**Categoria Tropical:**

- Manga
- Maracujá
- Goiaba
- Graviola

**Categoria Cítrica:**

- Laranja natural
- Limão
- Acerola
- Caju

## Estrutura da Página

### 1. Hero Section

- Carousel com autoloop (4s) de imagens de sucos
- Logo da marca centralizado
- Tagline impactante
- CTA principal para WhatsApp
- Overlay com gradiente para legibilidade

### 2. Produtos Destacados

- Grid responsivo (1 col mobile, 2-3 cols desktop)
- Cards com imagem, nome, descrição e preço
- Filtros por categoria
- Botão de pedido direto via WhatsApp

### 3. Sobre a Casa

- História da marca
- Diferenciais (frutas do Pará, frescor, qualidade)
- Imagem da loja/processo de preparo

### 4. Depoimentos

- Carousel de avaliações de clientes
- Fotos dos clientes (quando possível)
- Estrelas de avaliação

### 5. Área de Entrega

- Mapa ou ilustração da região do Guamá
- Informações sobre entrega gratuita
- Tempo médio de entrega

### 6. Contato

- Formulário com validação Zod
- Campos: nome, telefone, mensagem
- Integração direta com WhatsApp
- Horário de funcionamento

### 7. Footer

- Informações de contato completas
- Redes sociais
- Endereço
- Copyright

## Especificações UX/UI

### Design System

**Paleta de Cores:**

- Primária: Laranja vibrante (#FF6B35) - energia tropical
- Secundária: Verde natural (#4CAF50) - frescor e saúde
- Accent: Amarelo dourado (#FFC107) - alegria brasileira
- Neutros: Branco (#FFFFFF), Cinza claro (#F5F5F5)

**Tipografia:**

- Headings: Font weight bold, mobile 24-32px, desktop 36-48px
- Body: Font weight normal, mobile 16px, desktop 18px
- Contraste mínimo: 4.5:1 (WCAG AA)

### Responsividade

- Mobile First: 320px base
- Tablet: 768px+
- Desktop: 1024px+
- Large: 1280px+

### Performance

- Lazy loading para imagens
- Next Image com otimização automática
- Preload de fontes críticas
- Code splitting automático do Next.js

### Acessibilidade

- Navegação por teclado completa
- ARIA labels em todos os elementos interativos
- Alt text descritivo para imagens
- Contraste adequado em todos os textos
- Focus states visíveis

## Componentes Específicos

### Carousel Hero

```typescript
// Requisitos:
- Autoloop de 4 segundos
- Pause no hover
- Indicadores de slide
- Navegação touch/swipe
- Lazy loading de imagens
```

### WhatsApp Button

```typescript
// Funcionalidades:
- Botão flutuante fixo (bottom-right)
- Animação de pulse
- Abertura do WhatsApp com mensagem pré-definida
- Número: 5591981410052
```

### Product Cards

```typescript
// Estrutura:
- Imagem do produto
- Nome e descrição
- Preço formatado (R$)
- Botão "Pedir Agora"
- Categoria visual (badge)
```

### Contact Form

```typescript
// Validação Zod:
- Nome: mínimo 2 caracteres
- Telefone: formato brasileiro (11 dígitos)
- Mensagem: mínimo 10 caracteres
- Sanitização de dados
```

## Integração WhatsApp

### Funcionalidades

- Botão flutuante sempre visível
- Links diretos nos produtos
- Formulário de contato integrado
- Mensagens pré-formatadas por contexto

### Mensagens Padrão

```
- Geral: "Olá! Gostaria de conhecer os sucos da La Casa di Suco"
- Produto: "Olá! Tenho interesse no [PRODUTO]. Podem me ajudar?"
- Entrega: "Olá! Gostaria de saber sobre entrega no Guamá"
```

## Critérios de Sucesso

### Conversão

- CTAs visíveis e bem posicionados
- Processo de pedido simplificado
- Informações de entrega claras
- Prova social (depoimentos)

### Performance

- Core Web Vitals otimizados
- Tempo de carregamento < 3s
- Imagens otimizadas
- Bundle size reduzido

### Usabilidade

- Navegação intuitiva
- Legibilidade perfeita em mobile
- Interações responsivas
- Feedback visual adequado

## Estrutura de Arquivos Sugerida

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── carousel.tsx
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── products.tsx
│   │   ├── about.tsx
│   │   ├── testimonials.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   └── whatsapp-button.tsx
├── lib/
│   ├── schemas.ts (Zod)
│   ├── data.ts
│   └── utils.ts
└── types/
    └── index.ts
```

## Conteúdo Sugerido

### Headlines

- "Sabores Autênticos do Pará em Cada Gole"
- "Frutas Frescas, Tradição Paraense"
- "Do Coração da Amazônia Para Sua Casa"

### Descrições de Produto

- Açaí: "Açaí tradicional paraense, cremoso e energético"
- Cupuaçu: "Sabor único da Amazônia, cremoso e refrescante"
- Caju: "Doçura natural do caju paraense"

### Call-to-Actions

- "Peça Já pelo WhatsApp"
- "Experimente Agora"
- "Entrega Grátis no Guamá"
- "Faça Seu Pedido"

## Entregáveis

1. Código completo da landing page
2. Configurações do Next.js
3. Schemas Zod para validação
4. Componentes reutilizáveis
5. Estilos Tailwind organizados
6. README com instruções de deploy
7. Documentação dos componentes

---

**Observações Importantes:**

- Priorize a experiência mobile
- Foque na conversão via WhatsApp
- Mantenha a identidade visual amazônica/paraense
- Teste em dispositivos reais
- Valide acessibilidade com ferramentas
