# Ctrl Geek
 
Site de venda de colecionáveis, com vitrine de produtos e painel administrativo. Projeto desenvolvido como atividade prática.
 
## Funcionalidades
 
- Vitrine de colecionáveis
- Painel administrativo com tabela e pesquisa de produtos
- Cadastro e edição em janela modal (`<dialog>`)
- Exclusão de produtos
- API integrada ao banco de dados MySQL
 
## Tecnologias
 
- **Frontend:** HTML, CSS e JavaScript
- **Backend:** Node.js, Express, CORS e MySQL2
- **Banco de dados:** MySQL
 
## Estrutura do projeto
 
```
ctrl_geek_stoe/
├── backend/
├── frontend/
└── .gitignore
```
 
## Como executar
 
### Pré-requisitos
 
- [Node.js](https://nodejs.org/)
- MySQL
 
### 1. Clonar o repositório
 
```bash
git clone https://github.com/cruzdavi20101020-sudo/ctrl_geek_stoe.git
cd ctrl_geek_stoe
```
 
### 2. Criar o banco de dados
 
Execute o arquivo `schema.sql` no MySQL. Ele deve criar o banco `db_geekstore`, a tabela `produtos` e 5 produtos iniciais.
 
### 3. Iniciar a API
 
Confira o usuário e a senha do MySQL na configuração da conexão e rode:
 
```bash
cd backend
npm install
node server.js
```
 
### 4. Abrir o site
 
Abra `frontend/index.html` no navegador (ou use a extensão Live Server do VS Code). O painel fica em `frontend/admin.html`.
 
## Rotas da API
 
| Método | Rota             | Descrição          |
|--------|------------------|--------------------|
| GET    | `/listar`        | Lista os produtos  |
| POST   | `/cadastrar`     | Cadastra um produto |
| PUT    | `/atualizar/:id` | Atualiza um produto |
| DELETE | `/deletar/:id`   | Exclui um produto  |
 
## Identidade visual
 
Paleta **Vitrine Clean & Colecionador**:
 
| Uso                   | Cor       |
|-----------------------|-----------|
| Fundo principal       | `#F8F9FA` |
| Fundo dos cards       | `#FFFFFF` |
| Bordas                | `#E2E8F0` |
| Primária (compra)     | `#6D28D9` |
| Secundária (destaque) | `#F59E0B` |
| Texto                 | `#1E293B` |
 
