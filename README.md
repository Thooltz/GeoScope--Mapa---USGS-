# 🌍 GeoScope

Dashboard geoespacial profissional que exibe terremotos em tempo real no mapa, consumindo a API pública da USGS (United States Geological Survey). Desenvolvido com React, TypeScript e Vite, oferecendo uma experiência moderna, performática e acessível.

![GeoScope](https://via.placeholder.com/800x400/2563eb/ffffff?text=GeoScope+Dashboard)

## ✨ Features

### 🗺️ Visualização Interativa
- **Mapa em tempo real** com React Leaflet
- **Markers coloridos** baseados na magnitude dos terremotos
- **Popups informativos** com detalhes completos de cada evento
- **Botão de localização** para centralizar no usuário
- **Renderização otimizada** com memoização para performance

### 📊 Dashboard de Estatísticas
- Total de terremotos no período
- Maior magnitude registrada
- Média de magnitudes
- Gráfico de distribuição por faixa de magnitude (Recharts)

### 🔍 Filtros Avançados
- **Período**: Última hora, 24 horas ou 7 dias
- **Magnitude mínima**: Filtro por faixa (0, 1, 2, 3, 4, 5+)
- **Busca por local**: Busca textual com debounce (300ms)
- **Toggle "Somente fortes"**: Filtra apenas terremotos ≥ 5.0

### 📋 Lista Sincronizada
- Lista de terremotos sincronizada com o mapa
- **Ordenação** por magnitude ou data (ascendente/descendente)
- **Interação**: Clique no item centraliza o mapa e abre popup
- **Hover**: Destaca o marker correspondente (desktop)

### 🎨 UI/UX Moderna
- **Dark Mode / Light Mode** com persistência (localStorage)
- **Design responsivo**: Sidebar vira drawer no mobile
- **Estados de loading**: Skeletons e spinners
- **Empty states**: Mensagens amigáveis quando não há resultados
- **Error handling**: Tratamento de erros com retry
- **Acessibilidade**: ARIA labels, foco e contraste adequados

## 🛠️ Stack Tecnológica

- **React 18** + **TypeScript** - Framework e tipagem forte
- **Vite** - Build tool ultra-rápido
- **React Router** - Roteamento
- **TanStack Query (React Query)** - Gerenciamento de estado servidor e cache
- **Axios** - Cliente HTTP
- **React Leaflet + Leaflet** - Mapas interativos
- **Styled Components** - CSS-in-JS com theming
- **Recharts** - Gráficos e visualizações
- **ESLint + Prettier** - Code quality e formatação

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ e npm/yarn/pnpm

### Passos

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/geoscope.git
cd geoscope
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

4. **Acesse no navegador**
```
http://localhost:5173
```

## 🏗️ Estrutura do Projeto

```
src/
├── app/                    # Configuração e providers
│   ├── hooks/             # Hooks globais (useLocalStorageTheme)
│   └── providers/         # Providers (Query, Theme)
├── components/             # Componentes reutilizáveis
│   ├── layout/            # Header, Sidebar
│   └── ui/                # Button, Input, Card, Loading, etc.
├── features/              # Features por domínio
│   └── earthquakes/      # Feature de terremotos
│       ├── components/   # EarthquakeMap, StatsDashboard
│       ├── hooks/        # useEarthquakes, useDebounce
│       └── services/     # usgsApi.ts
├── lib/                   # Utilitários e tipos
│   ├── types.ts          # Tipos TypeScript
│   └── utils.ts          # Funções utilitárias
├── pages/                 # Páginas da aplicação
│   └── Home.tsx          # Página principal
├── styles/                # Estilos globais e tema
│   ├── global.ts         # GlobalStyle
│   └── theme.ts          # Tema light/dark
├── App.tsx                # Componente raiz
└── main.tsx              # Entry point
```

## 🔌 API

O projeto consome a API pública da **USGS Earthquake API** (sem necessidade de chave):

- **1 hora**: `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson`
- **24 horas**: `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson`
- **7 dias**: `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson`

Documentação: [USGS Earthquake API](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php)

## 🚀 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm run preview` - Preview do build de produção
- `npm run lint` - Executa ESLint
- `npm run format` - Formata código com Prettier

## 📱 Responsividade

- **Desktop**: Layout em 2 colunas (Sidebar fixa + Mapa)
- **Mobile**: Sidebar vira drawer com toggle button
- **Tablet**: Layout adaptativo

## 🎯 Performance

- **React Query**: Cache de 60s com refetch automático
- **Memoização**: Componentes e markers otimizados
- **Debounce**: Busca com delay de 300ms
- **Lazy loading**: Componentes carregados sob demanda

## 🔒 Acessibilidade

- ARIA labels em elementos interativos
- Navegação por teclado
- Contraste adequado (WCAG AA)
- Foco visível em elementos interativos

## 📸 Screenshots

### Desktop - Light Mode
![Desktop Light](https://via.placeholder.com/1200x800/f8fafc/1e293b?text=Desktop+Light+Mode)

### Desktop - Dark Mode
![Desktop Dark](https://via.placeholder.com/1200x800/0f172a/f1f5f9?text=Desktop+Dark+Mode)

### Mobile
![Mobile](https://via.placeholder.com/400x800/ffffff/1e293b?text=Mobile+View)

## 🚢 Deploy

O projeto está pronto para deploy na **Vercel**:

1. Conecte seu repositório GitHub à Vercel
2. Configure o build command: `npm run build`
3. Configure o output directory: `dist`
4. Deploy automático a cada push!

## 🔮 Melhorias Futuras

- [ ] Notificações push para terremotos fortes
- [ ] Histórico de terremotos salvos
- [ ] Exportação de dados (CSV/JSON)
- [ ] Modo offline com Service Workers
- [ ] Animações de entrada dos markers
- [ ] Filtro por região geográfica
- [ ] Timeline interativa
- [ ] Comparação entre períodos
- [ ] Integração com outras APIs (tsunami warnings, etc.)
- [ ] PWA completo com instalação

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para visualização de dados geoespaciais em tempo real.

---

**GeoScope** - Visualize terremotos em tempo real ao redor do mundo 🌍
