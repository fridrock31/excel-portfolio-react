# Excel Portfolio React - Aplicação Avançada de Portfólio de Projetos Excel

Uma aplicação React moderna e sofisticada para exibir e gerenciar um portfólio de projetos Excel com funcionalidades avançadas, análise de dados em tempo real e interface de usuário intuitiva.

## 🎯 Características Principais

### Funcionalidades Avançadas
- **Dashboard Estatístico**: Exibe métricas em tempo real com cálculos complexos e memoização para otimização de performance
- **Análise de Dados**: Gráficos interativos com Recharts (LineChart, PieChart, BarChart)
- **Filtragem e Ordenação Dinâmica**: Algoritmos eficientes para filtrar projetos por categoria e ordenar por múltiplos critérios
- **Modal Detalhado**: Visualização completa de informações de projetos com animações suaves
- **Gestão de Estado Avançada**: Implementação de hooks customizados e otimizações com `useMemo` e `useCallback`

### Design UX/UI Aprimorado
- **Interface Moderna**: Design responsivo com gradientes e animações fluidas
- **Bootstrap 5 Integration**: Componentes React-Bootstrap para consistência visual
- **Animações CSS**: Transições suaves, efeitos de hover e animações de entrada
- **Temas Personalizados**: Sistema de cores com CSS variables para fácil customização
- **Responsividade Completa**: Otimizado para desktop, tablet e dispositivos móveis

### Tecnologias Utilizadas
- **React 19**: Framework JavaScript moderno
- **TypeScript**: Tipagem estática para maior segurança
- **Bootstrap 5**: Framework CSS robusto
- **React-Bootstrap**: Componentes Bootstrap em React
- **Recharts**: Biblioteca de gráficos para React
- **Lucide React**: Ícones SVG modernos
- **XLSX**: Manipulação de arquivos Excel (preparado para integração)
- **Vite**: Build tool rápido e eficiente

## 📊 Estrutura de Dados

### Projetos Excel
Cada projeto contém:
```typescript
{
  id: number;
  name: string;
  description: string;
  category: string;
  status: 'completed' | 'in-progress' | 'planned';
  metrics: {
    rows: number;
    columns: number;
    formulas: number;
  };
  performance: number; // 0-100
  tags: string[];
}
```

### Dados de Exemplo
A aplicação inclui 5 projetos de exemplo:
1. **Sales Analytics Dashboard** - Rastreamento de vendas com métricas em tempo real
2. **Financial Planning Model** - Modelo de previsão financeira com análise de cenários
3. **Inventory Management System** - Sistema de gestão de inventário multi-warehouse
4. **HR Analytics Suite** - Análise de recursos humanos e planejamento de força de trabalho
5. **Budget Allocation Tool** - Ferramenta de alocação de orçamento com otimização

## 🚀 Como Usar

### Instalação

```bash
# Clonar o repositório
git clone https://github.com/fridrock31/excel-portfolio-react.git
cd excel-portfolio-react

# Instalar dependências
pnpm install
# ou
npm install
```

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm run dev
# ou
npm run dev

# Acessar em http://localhost:3000
```

### Build para Produção

```bash
# Compilar para produção
pnpm run build
# ou
npm run build

# Visualizar build de produção
pnpm run preview
# ou
npm run preview
```

## 📁 Estrutura do Projeto

```
excel-portfolio-react/
├── client/
│   ├── public/              # Arquivos estáticos
│   ├── src/
│   │   ├── components/      # Componentes React reutilizáveis
│   │   │   └── ui/         # Componentes shadcn/ui
│   │   ├── pages/          # Páginas da aplicação
│   │   │   └── Home.tsx    # Página principal com toda a lógica
│   │   ├── styles/         # Estilos CSS customizados
│   │   │   └── home.css    # Estilos da página home
│   │   ├── contexts/       # Contextos React
│   │   ├── hooks/          # Hooks customizados
│   │   ├── lib/            # Utilitários e helpers
│   │   ├── App.tsx         # Componente raiz
│   │   ├── main.tsx        # Ponto de entrada
│   │   └── index.css       # Estilos globais
│   └── index.html          # Template HTML
├── server/                  # Placeholder para backend
├── shared/                  # Código compartilhado
├── package.json            # Dependências do projeto
├── vite.config.ts          # Configuração do Vite
└── tsconfig.json           # Configuração do TypeScript
```

## 🎨 Componentes Principais

### Home.tsx
Componente principal que contém:
- **Header Section**: Seção de apresentação com gradiente e ícones
- **Statistics Section**: Cards com estatísticas calculadas dinamicamente
- **Analytics Section**: Gráficos interativos com dados em tempo real
- **Projects Section**: Grid de projetos com filtros e ordenação
- **Project Details Modal**: Modal detalhado para cada projeto
- **Footer Section**: Rodapé com informações de contato

## 🔧 Funcionalidades Avançadas de JavaScript

### Otimizações de Performance
```typescript
// Memoização de cálculos complexos
const stats = useMemo<DashboardStats>(() => {
  return {
    totalProjects: EXCEL_PROJECTS.length,
    completedProjects: EXCEL_PROJECTS.filter(p => p.status === 'completed').length,
    totalRows: EXCEL_PROJECTS.reduce((sum, p) => sum + p.metrics.rows, 0),
    totalFormulas: EXCEL_PROJECTS.reduce((sum, p) => sum + p.metrics.formulas, 0),
  };
}, []);

// Filtragem e ordenação com useMemo
const filteredProjects = useMemo(() => {
  let filtered = EXCEL_PROJECTS;
  
  if (filterCategory) {
    filtered = filtered.filter(p => p.category === filterCategory);
  }

  return filtered.sort((a, b) => {
    switch (sortBy) {
      case 'performance':
        return b.performance - a.performance;
      case 'rows':
        return b.metrics.rows - a.metrics.rows;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });
}, [filterCategory, sortBy]);
```

### Callbacks Otimizados
```typescript
// useCallback para evitar re-renders desnecessários
const handleSelectProject = useCallback((project: ExcelProject) => {
  setSelectedProject(project);
  setShowModal(true);
}, []);

const handleDownloadProject = useCallback((projectId: number) => {
  const project = EXCEL_PROJECTS.find(p => p.id === projectId);
  if (project) {
    alert(`Downloading ${project.name}...`);
  }
}, []);
```

## 🎯 Funcionalidades de UX/UI

### Animações CSS
- **Slide In Up**: Animação de entrada dos cards de estatísticas
- **Float Animation**: Movimento suave dos elementos de fundo no header
- **Hover Effects**: Transformações ao passar o mouse
- **Transições Suaves**: Todas as mudanças de estado com transições CSS

### Design Responsivo
- **Mobile First**: Desenvolvido com abordagem mobile-first
- **Breakpoints**: Otimizado para xs, sm, md, lg, xl
- **Flexbox & Grid**: Layouts modernos e flexíveis
- **Touch Friendly**: Botões e elementos com tamanho adequado para toque

### Acessibilidade
- **Semantic HTML**: Uso correto de tags semânticas
- **ARIA Labels**: Atributos de acessibilidade onde necessário
- **Keyboard Navigation**: Suporte completo a navegação por teclado
- **Contraste de Cores**: Razão de contraste adequada para legibilidade

## 📊 Gráficos e Visualizações

### Trend Analysis
Gráfico de linha mostrando tendências com linhas de alvo para comparação

### Category Distribution
Gráfico de pizza mostrando a distribuição de projetos por categoria

### Performance Metrics
Barras de progresso indicando o desempenho de cada projeto

## 🔐 Segurança

- **TypeScript**: Tipagem estática para evitar erros em tempo de execução
- **Input Validation**: Validação de entradas do usuário
- **Error Boundaries**: Tratamento de erros com componentes React
- **Sanitização**: Proteção contra XSS e injeção de código

## 📈 Escalabilidade

A aplicação foi projetada para ser facilmente escalável:

### Para Adicionar Novos Projetos
1. Adicionar novo objeto à array `EXCEL_PROJECTS`
2. Os filtros e gráficos se atualizam automaticamente

### Para Integração com Backend
1. Substituir `EXCEL_PROJECTS` com chamadas à API
2. Usar `useEffect` para buscar dados
3. Implementar tratamento de loading e erro

### Para Adicionar Novas Categorias
1. Os filtros são gerados dinamicamente da array de projetos
2. Nenhuma alteração manual necessária

## 🛠️ Customização

### Cores
Editar as variáveis CSS em `client/src/styles/home.css`:
```css
:root {
  --primary-color: #0088FE;
  --secondary-color: #00C49F;
  --accent-color: #FFBB28;
  --danger-color: #FF8042;
}
```

### Fontes
Modificar em `client/src/index.css` e `client/src/styles/home.css`

### Layout
Ajustar as classes Bootstrap em `client/src/pages/Home.tsx`

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido por **Manus AI** em colaboração com o usuário.

## 🤝 Contribuições

Contribuições são bem-vindas! Por favor, faça um fork do projeto e envie um pull request.

## 📞 Suporte

Para suporte, abra uma issue no repositório GitHub ou entre em contato através do email fornecido no rodapé da aplicação.

---

**Versão**: 1.0.0  
**Data de Criação**: Outubro 2025  
**Última Atualização**: Outubro 2025

