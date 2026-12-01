# Sistema de Processos e Mediações

Sistema desenvolvido para organizar e gerenciar processos e mediações, substituindo controles anteriormente realizados em planilhas.

## Funcionalidades

- Cadastro, edição, exclusão e pesquisa de processos.
- Cadastro e edição de mediações vinculadas aos processos.
- Registro do histórico de atualizações das mediações.
- Consulta aos detalhes dos processos e das mediações.
- Geração de relatórios com dados consolidados.
- Identificação de casos encerrados e em andamento.

## Tecnologias utilizadas

- Node.js
- Express
- PostgreSQL
- EJS
- HTML5
- CSS3
- node-postgres (pg)
- dotenv

## Estrutura do projeto

A aplicação utiliza uma organização em camadas:

- **Routes:** definição das rotas da aplicação.
- **Controllers:** recebimento das requisições e envio das respostas.
- **Services:** implementação das regras de negócio.
- **Repositories:** comunicação com o banco de dados.
- **Views:** páginas desenvolvidas com EJS.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/viitorfernandess/sistema-processo-mediacao.git
```

### 2. Acessar a pasta do projeto

```bash
cd sistema-processo-mediacao
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o banco de dados

Crie um banco de dados PostgreSQL vazio.

Em seguida, abra o arquivo `schema.sql` no Beekeeper Studio, conecte-se ao banco recém-criado e execute o conteúdo do arquivo para criar as tabelas e seus relacionamentos.

### 5. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e configure as seguintes variáveis:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nome_do_banco
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
PORT=3000
```

Substitua os valores de acordo com a configuração do seu PostgreSQL.

**Importante:** não compartilhe o arquivo `.env`, pois ele contém informações de acesso ao banco de dados.

### 6. Iniciar a aplicação

```bash
npm run dev
```

A aplicação estará disponível em:

http://localhost:3000

## Banco de dados

O projeto utiliza três tabelas principais:

- `processos`: armazena os dados dos processos cadastrados.
- `mediacoes`: armazena os dados das mediações vinculadas aos processos.
- `historico_mediacoes`: registra as atualizações realizadas nas mediações.

A estrutura do banco de dados está documentada no arquivo `schema.sql`.

## Objetivo do projeto

Desenvolver uma aplicação para centralizar informações, facilitar o acompanhamento dos processos e mediações e reduzir a dependência de controles manuais em planilhas.

---

**Desenvolvido por Vitor Azevedo Fernandes.**