# Projeto Minúcias

Uma reflexão sobre o valor estético dos elementos que compõem o cotidiano urbano. A partir de registros fotográficos de superfícies aparentemente insignificantes, a elaboração de um discurso visual que ressignifica as noções de beleza, materialidade e percepção.

## 🎨 Sobre o Projeto

O Projeto Minúcias convida o observador a reavaliar a relação com o espaço urbano e com os elementos da paisagem visual contemporânea. Ao deslocar o foco para detalhes ignorados — manchas, rachaduras, texturas — o projeto revela a beleza oculta no cotidiano.

## 🚀 Tecnologias Utilizadas

- **React 18** - Framework principal
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Three.js** - Renderização WebGL
- **Tailwind CSS** - Estilização
- **Shadcn/ui** - Componentes de interface

## 📁 Estrutura do Projeto

```
src/
├── components/           # Componentes React
│   ├── Header/          # Cabeçalho com navegação
│   ├── LoadingScreen.*  # Tela de carregamento com WebGL
│   ├── WebGLBackground.*# Fundo interativo WebGL
│   ├── Logo/            # Componente da logo
│   ├── ArtworkSection/  # Seções das obras
│   ├── AboutSection/    # Seção sobre o projeto
│   ├── ArtistSection/   # Seção sobre o artista
│   ├── CarouselSection/ # Carrossel de imagens
│   ├── Footer/          # Rodapé
│   └── ui/              # Componentes de interface
├── context/             # Contextos React
├── hooks/               # Hooks customizados
├── lib/                 # Utilitários
├── pages/               # Páginas da aplicação
├── App.tsx              # Componente principal
├── main.tsx             # Ponto de entrada
└── content.json         # Conteúdo do site

public/
├── images/              # Imagens das obras
├── audio/               # Arquivos de áudio
└── assets/              # Outros recursos
```

## 🎯 Funcionalidades Principais

### Tela de Carregamento Interativa
- Fundo WebGL responsivo que segue o mouse
- Animação de progresso
- Botão "ENTRAR" com gradiente animado

### Navegação Suave
- Header fixo com logo e menu
- Scroll suave entre seções
- Design responsivo

### Seções de Obras
- Galeria interativa de obras
- Audiodescrição para acessibilidade
- Fonogramas sensoriais

### Recursos de Acessibilidade
- Audiodescrição das obras
- Controles de áudio ambiente
- Design inclusivo

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone [url-do-repositorio]

# Entre no diretório
cd projeto-minucias

# Instale as dependências
npm install
```

### Desenvolvimento
```bash
# Inicie o servidor de desenvolvimento
npm run dev

# Acesse http://localhost:5173
```

### Build para Produção
```bash
# Gere os arquivos de produção
npm run build

# Visualize o build localmente
npm run preview
```

## 🎨 Customização

### Cores do Projeto
- **Azul Principal**: `#3a6186`
- **Roxo Secundário**: `#89254e` 
- **Fundo Escuro**: `#0a0a0a`

### WebGL Background
O fundo interativo utiliza shaders customizados para criar efeitos visuais que respondem ao movimento do mouse. O código está em `src/components/WebGLBackground.tsx`.

### Animações
- Gradientes animados nos botões
- Transições suaves entre seções
- Efeitos de hover personalizados

## 📱 Responsividade

O projeto é totalmente responsivo, adaptando-se a:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)

## 🔧 Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm run preview` - Visualizar build local
- `npm run lint` - Verificar código

## 📄 Licença

Este projeto é parte de uma exposição artística. Todos os direitos reservados.

## 👨‍🎨 Créditos

**Artista**: [Nome do Artista]
**Desenvolvimento**: Projeto desenvolvido com React e Three.js
**Ano**: 2024

---

*Uma reflexão sobre o valor estético dos elementos que compõem o cotidiano urbano.*

