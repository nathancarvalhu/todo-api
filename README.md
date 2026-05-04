# ToDo API

Projeto simples de lista de tarefas feito com ASP.NET Core + Entity Framework + SQL Server.

A ideia foi treinar CRUD completo, conexão com banco e um frontend básico pra usar no dia a dia.

---

## Funcionalidades

* Criar tarefa
* Listar tarefas
* Atualizar (editar / concluir)
* Deletar
* Filtro por prioridade e status

---

## Tecnologias

* ASP.NET Core
* Entity Framework
* SQL Server
* Docker
* HTML / CSS / JavaScript

---

## Como rodar o projeto

### 1. Subir o banco com Docker

Se tiver Docker instalado, roda esse comando no terminal:

docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=SuaSenha123!" -p 1434:1433 -d mcr.microsoft.com/mssql/server:2022-latest

Explicando rápido:

* `ACCEPT_EULA=Y` → só aceita os termos da Microsoft (obrigatório)
* `SA_PASSWORD` → senha do banco (pode trocar se quiser)
* usuário padrão do banco: **sa**

---

### 2. Criar o arquivo de configuração

Cria um arquivo na raiz do projeto com o nome:

appsettings.Development.json

E coloca isso dentro:

{
"ConnectionStrings": {
"DefaultConnection": "Server=localhost,1434;Database=TodoDb;User Id=sa;Password=SuaSenha123!;Encrypt=True;TrustServerCertificate=True;"
}
}

> Usa a mesma senha que colocou no Docker.

---

### 3. Criar o banco

Rodar no terminal:

dotnet ef database update

---

### 4. Rodar o projeto

dotnet run

---

### 5. Acessar

Swagger:
https://localhost:xxxx/swagger

Frontend:
https://localhost:xxxx

---

## Observações

* O arquivo `appsettings.Development.json` não está no repositório por segurança
* Cada pessoa que rodar o projeto precisa criar o seu
* O frontend é bem simples, só pra testar a API mesmo

---

## Melhorias futuras

* Autenticação de usuário
* Melhorar o frontend
* Deploy em algum serviço online

---

Projeto feito para estudo.
