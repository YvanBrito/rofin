# Rofin - Sistema de Planejamento Financeiro

Sistema completo de gerenciamento financeiro pessoal com controle de receitas, despesas, categorias e orçamentos.

## 🚀 Tecnologias

### Backend
- Java 21
- Spring Boot 3.5
- PostgreSQL 15
- Maven

### Frontend
- Next.js 14
- TypeScript
- NextAuth.js
- TailwindCSS

## 📋 Pré-requisitos

- Docker
- Docker Compose

## 🔧 Como Executar o Projeto

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd rofin
```

### 2. Suba os containers

```bash
docker compose up --build
```

Este comando irá:
- Criar e configurar o banco de dados PostgreSQL
- Executar os scripts de inicialização com dados de exemplo
- Construir e iniciar a aplicação backend (Spring Boot)
- Construir e iniciar a aplicação frontend (Next.js)

### 3. Acesse a aplicação

Abra o navegador e acesse:
```
http://localhost:3000
```

### 4. Faça login

Use as seguintes credenciais para acessar:

- **Email:** `admin@teste.com`
- **Senha:** `admin123`

## 🐳 Portas Utilizadas

- **Frontend:** `3000`
- **Backend API:** `8080`
- **PostgreSQL:** `5432`

## 📦 Estrutura do Projeto

```
rofin/
├── rofin_backend/          # API Spring Boot
│   ├── src/
│   ├── docker-entrypoint-initdb.d/  # Scripts SQL de inicialização
│   └── Dockerfile
├── rofin_frontend/         # Aplicação Next.js
│   ├── src/
│   └── Dockerfile
└── docker-compose.yml      # Orquestração dos containers
```

## 🗄️ Dados Iniciais

O banco de dados é populado automaticamente com:
- Usuário administrador (admin@teste.com)
- Categorias de receitas e despesas
- Subcategorias
- Modos de pagamento (Crédito, Débito, Dinheiro, PIX)
- Transações de exemplo

## 🛠️ Comandos Úteis

### Parar os containers
```bash
docker compose down
```

### Parar e remover volumes (limpa o banco de dados)
```bash
docker compose down -v
```

### Ver logs de um serviço específico
```bash
docker compose logs -f postgres
docker compose logs -f api
docker compose logs -f front
```

### Reconstruir as imagens
```bash
docker compose up --build
```

## 📝 Variáveis de Ambiente

As variáveis de ambiente necessárias estão configuradas no `docker-compose.yml`. Para ambientes de produção, crie um arquivo `.env` na raiz do projeto.

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.
