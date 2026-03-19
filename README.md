### LogiTrack - Sistema de Gestão de Frota
- Descrição do Projeto

O LogiTrack é uma aplicação web para gerenciamento de frotas, com foco no controle de manutenções, monitoramento de indicadores e apoio à tomada de decisão.

O sistema permite visualizar dados consolidados da frota, registrar manutenções e acompanhar o status operacional dos veículos.
##### #### ####
##  Arquitetura e Tecnologias
- Frontend:
Angular (Standalone Components)
TypeScript
Bootstrap 5
Chart.js

- Backend:
Java 17
Spring Boot
Spring Data JPA
Spring Security
Hibernate

#### #### ####

## Infraestrutura

Docker
Docker Compose
PostgreSQL

## Autenticação

O sistema possui uma tela de login com autenticação simples:
Validação realizada no backend
Senhas protegidas com BCrypt
Sessão armazenada no localStorage

Endpoint:
POST /auth/login
Exemplo:
{
  "username": "lysandra.moreno",
  "password": "123456"
}
## Decisões Técnicas
- Angular Standalone

- Redução de complexidade e melhor organização.

- Autenticação simples

- Implementação leve com possibilidade futura de JWT.

## Dockerização completa

O sistema roda totalmente via containers:
- Backend
- Frontend (Nginx)
- Banco de dados
- Chart.js

#### #### ####

## Para visualização de dados no dashboard.

## Banco de Dados

- Usuário
CREATE TABLE usuario (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
- Dados iniciais (automáticos)

## O sistema pode inicializar dados automaticamente via data.sql.

## Endpoints da API
- Auth
POST /auth/login
- Dashboard
GET /api/dashboard
- Manutenção
POST   /api/manutencao
PUT    /api/manutencao/{id}
DELETE /api/manutencao/{id}
GET    /api/veiculos

## Regras de Negócio

- Datas válidas
- Campos obrigatórios
- Login com validação
- Controle básico de fluxo

#### #### ####

## Como Executar o Projeto
- COM DOCKER (RECOMENDADO)
Pré-requisitos:

Docker instalado

Rodar o sistema completo:
docker compose up --build
Acessos:
Serviço	URL
Frontend	http://localhost:4200
Backend	http://localhost:8080
Banco	localhost:5432
###### ######

- Modo desenvolvimento (sem Docker)
Backend:
mvn spring-boot:run
Frontend:
npm install
ng serve

 Configuração de CORS
registry.addMapping("/**")
    .allowedOrigins("http://localhost:4200")
    .allowedMethods("*")
    .allowedHeaders("*");
    
## Segurança

- BCrypt para senhas
- Validação backend
- Estrutura pronta para JWT

##### ##### #####

## Melhorias Futuras

- JWT
- Controle de roles
- Logs
- Deploy em cloud
- CI/CD

### Autora ###

Lysandra Kathleen Bezerra Moreno
