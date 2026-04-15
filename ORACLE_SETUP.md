# CBM Tickets — Setup com Oracle XE via Docker

## Pré-requisitos

1. **Docker Desktop** instalado e rodando
2. **Conta gratuita** no [Oracle Container Registry](https://container-registry.oracle.com)
3. **Aceitar os termos de licença** do Oracle XE:
   - Acesse: container-registry.oracle.com → Database → express
   - Clique em "Continue" e aceite o contrato

---

## Passo a passo

### 1. Login no Oracle Container Registry

```bash
docker login container-registry.oracle.com
# Usuário e senha da sua conta Oracle
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env
# Edite o .env se quiser mudar as senhas
```

### 3. Subir o container

```bash
docker-compose up -d
```

> A primeira inicialização pode levar **5 a 10 minutos**.  
> O Oracle precisa criar os arquivos de dados e executar o script de setup.

### 4. Acompanhar a inicialização

```bash
# Aguarde até ver: "DATABASE IS READY TO USE!"
docker logs -f cbm-tickets-oracle
```

Você também verá a mensagem do nosso script:
```
>>> Schema CBM_TICKETS criado com sucesso no PDB XEPDB1!
```

### 5. Instalar dependências e subir a API

```bash
npm install
npm run dev
```

O TypeORM (`synchronize: true` em desenvolvimento) criará todas as tabelas  
automaticamente no schema `CBM_TICKETS` e o seed populará os dados iniciais.

---

## Dados de conexão

| Campo         | Valor                  |
|---------------|------------------------|
| Host          | localhost              |
| Porta         | 1521                   |
| Service Name  | XEPDB1 *(PDB)*         |
| Usuário app   | CBM_TICKETS            |
| Senha app     | CbmTickets#App2024     |
| Usuário admin | SYSTEM                 |
| Senha admin   | CbmTickets#SYS2024     |

---

## Conectar com um cliente SQL (DBeaver, SQL Developer, etc.)

```
Driver:       Oracle Thin
Host:         localhost
Port:         1521
Service Name: XEPDB1
Username:     CBM_TICKETS
Password:     CbmTickets#App2024
```

---

## Parar / remover o container

```bash
# Parar (preserva os dados)
docker-compose stop

# Remover container (preserva o volume com dados)
docker-compose down

# Remover tudo, inclusive dados
docker-compose down -v
```

---

## Modo "thin" do oracledb v6+

Este projeto usa o driver **oracledb v6+** em modo **thin** (padrão),  
que é puro JavaScript — **não é necessário instalar o Oracle Instant Client**.

Se precisar de recursos avançados (thick mode), instale o  
[Oracle Instant Client](https://www.oracle.com/database/technologies/instant-client.html)  
e remova/ajuste a opção `extra.thickMode: false` em `src/config/database.ts`.
