# Quadro Kanban SD

Uma aplicação de quadro Kanban para gerenciamento de tickets no Service Desk(SD). Permite a visualização e organização de tarefas em diferentes estágios do fluxo de trabalho.

## Funcionalidades

- Visualização de tickets em colunas (Cadastrar, Atualizar, Validar).
- Arrastar e soltar (Drag-and-drop) de tickets entre as colunas.
- Criação, atualização e movimentação de tickets.
- Detalhes do ticket, incluindo prioridade, solucionador, descrição, impacto, etc.
- Modais para:
    - Atualizar o status do ticket.
    - Adicionar tickets anexados.
    - Gerar comunicados de incidentes ativos.
    - Gerar comunicados de incidentes normalizados.
    - Cancelar tickets.
- Copiar conteúdo do comunicado para a área de transferência.

## Funcionalidades Futuras

- Deploy da aplicação em um ambiente de nuvem (ex: Vercel, Netlify, AWS).
- Containerização da aplicação com Docker para facilitar o deploy e a portabilidade.

## Tecnologias Utilizadas

- **Frontend:**
    - [React](https://react.dev/)
    - [TypeScript](https://www.typescriptlang.org/)
    - [Vite](https://vitejs.dev/)
    - [Tailwind CSS](https://tailwindcss.com/)

- **Linting e Formatação:**
    - [ESLint](https://eslint.org/)
    - [Prettier](https://prettier.io/)

## Como Executar o Projeto

Siga as instruções abaixo para executar o projeto em seu ambiente local.

### Pré-requisitos

- [Node.js](https://nodejs.org/en) (versão 18 ou superior)
- [Yarn](https://yarnpkg.com/) (ou `npm`)

### Instalação

1.  Clone o repositório do projeto:

    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd kanban-sd
    ```

2.  Instale as dependências do projeto. Se você utiliza `yarn`, execute:

    ```bash
    yarn install
    ```

    Caso prefira `npm`, execute:

    ```bash
    npm install
    ```

### Execução

1.  Para iniciar o servidor de desenvolvimento, execute:

    ```bash
    yarn dev
    ```

    ou com `npm`:

    ```bash
    npm run dev
    ```

2.  Abra seu navegador e acesse a seguinte URL:

    [http://localhost:5173](http://localhost:5173) (a porta pode variar se a 5173 estiver em uso).

## Scripts Disponíveis

No `package.json`, você encontrará os seguintes scripts:

- `yarn dev`: Inicia o servidor de desenvolvimento.
- `yarn build`: Compila o projeto para produção.
- `yarn lint`: Executa o linter (ESLint) para verificar a qualidade do código.
- `yarn format`: Formata o código utilizando o Prettier.
- `yarn preview`: Inicia um servidor local para visualizar a build de produção.
