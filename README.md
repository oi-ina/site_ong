<div align="center">

# ◢◤ X · F R Á G I L ◥◣

### Plataforma colaborativa de triagem clínica para a Síndrome do X Frágil

```
─────────────────────────────────────────────────────────────────────
        para a ONG e os profissionais que tentam,
        contra os custos altíssimos do teste genético,
        identificar quem realmente precisa ser testado
─────────────────────────────────────────────────────────────────────
```

[![stack](https://img.shields.io/badge/stack-Node%20·%20SQLite%20·%20React-1c0d4a?style=for-the-badge)](#a-arquitetura)
[![intro](https://img.shields.io/badge/intro-Remotion-fb7185?style=for-the-badge)](#o-vídeo-de-abertura)
[![db](https://img.shields.io/badge/banco-migrations%20zero--config-10b981?style=for-the-badge)](#o-banco-de-dados)
[![status](https://img.shields.io/badge/status-pronta_pra_demo-7c3aed?style=for-the-badge)](#)

</div>

---

## ⌬ Em três linhas

```bash
git clone https://github.com/oi-ina/plataforma_sindromeX_fragil.git
cd plataforma_sindromeX_fragil
npm install && npm run start
```

Abre em **http://localhost:5173**.

> **Sem MySQL, sem Workbench, sem PHP, sem `mysqli`.**
> O banco é um arquivo `data/x-fragil.sqlite3` criado automaticamente pelas migrations na primeira execução.

**Credenciais prontas pra demonstrar:**

| Perfil | Email | Senha |
|---|---|---|
| Administrador | `admin@xfragil.local` | `admin123` |
| Profissional (pedagoga) | `ina@xfragil.local` | `ina123` |

---

## ⌬ O porquê

> *"Essa plataforma na verdade é pra ser um facilitador para compreensão se as características do paciente realmente estão de acordo com a doença, porque muitas vezes ela é confundida com autismo e também muitos médicos mandam pra ONG pessoas que tem suspeita, mas são suspeitas equivocadas, que com a simples resposta do questionário das características físicas evitaria grandes gastos de tempo e dinheiro."*
> — **Ina**, sobre o que a plataforma precisa resolver

A Síndrome do X Frágil é a causa hereditária mais comum de deficiência intelectual. Ela é confundida com autismo na maioria dos primeiros encaminhamentos, e o teste genético confirmatório custa em torno de **R$ 1.500** — caro demais para a ONG aplicar em todo paciente com suspeita.

Esta plataforma é o filtro inteligente entre **"suspeita"** e **"vamos testar"**.

```
                   ┌───────────────────┐
                   │   profissional     │
                   │   suspeita do      │
                   │   X Frágil         │
                   └─────────┬─────────┘
                             │
                             ▼
                   ┌───────────────────┐    ┌──────────────────┐
                   │   cadastra na     │ ←→ │  outros profis-  │
                   │   plataforma      │    │  sionais e fami- │
                   │                   │    │  liares respon-  │
                   └─────────┬─────────┘    │  dem o escore    │
                             │              │  com perspec-    │
                             ▼              │  tivas distintas │
                   ┌───────────────────┐    └──────────────────┘
                   │ aplica escore     │            ▲
                   │ (sintomas +       │────────────┘
                   │  fotos + vídeos)  │
                   └─────────┬─────────┘
                             │
                             ▼
                   ┌───────────────────┐
                   │ escore ≥ limiar?  │
                   └─────┬──────┬──────┘
                     sim │      │ não
                         ▼      ▼
                   ┌─────────┐ ┌─────────────────┐
                   │ teste   │ │ acompanha,      │
                   │ genético│ │ aplica novo     │
                   │ pago    │ │ escore depois   │
                   └─────────┘ └─────────────────┘
```

---

## ⌬ O que ela faz

#### Cadastro multiprofissional
Médicos, pedagogos, fonoaudiólogos, psicólogos, terapeutas ocupacionais, assistentes sociais, voluntários da ONG — **qualquer profissional vinculado** pode cadastrar pacientes. Cada conta carrega registro profissional (CRM, CRP, CREFITO…) e organização.

#### Escore ponderado por sexo
A Síndrome do X Frágil afeta meninos mais severamente que meninas (estão num cromossomo X, e meninas têm um X "saudável" compensando). O cálculo do escore aplica peso reduzido em mulheres para sintomas comportamentais e cognitivos, e ignora sintomas masculinos-only como macroorquidismo.

#### Múltiplos escores por paciente, com respondente registrado
Mesma criança pode ter o escore respondido pelo profissional, pela mãe, pela professora, pelo pai — e cada resposta é guardada com **quem** respondeu e **qual o vínculo**, porque o comportamento muda conforme o acompanhante.

#### Rastreamento da família
Quando o teste genético confirma X Frágil, **a mutação tipicamente está em outros parentes próximos**. A plataforma armazena familiares com linha (materna/paterna), diagnóstico conhecido e sintomas observados — base de dados para rastreio genético.

#### Anexos visuais
Fotos e vídeos do paciente — hiperelasticidade nos dedos, face alongada, comportamento — ficam vinculados ao prontuário. Evidência visual ajuda a ONG a decidir o encaminhamento.

#### Encaminhamento racional
O limiar do escore é configurável pelo admin. Quando ultrapassado, a plataforma marca o paciente como "encaminhado p/ teste" automaticamente e o lista no relatório.

#### Tudo auditado
Hash de senha com bcrypt, sessão JWT, controle de perfil, log de auditoria em todas as ações (criação/edição/exclusão/login). RNF08, RNF09, RNF10 e RNF14 cobertos.

---

## ⌬ O vídeo de abertura

A landing page abre com um **vídeo animado construído inteiramente em código React** usando [Remotion](https://www.remotion.dev/). Nada de `.mp4` no repo — quatro cenas (cromossomos em órbita → definição da síndrome → três pilares da plataforma → CTA) animam quadro-a-quadro no navegador via `@remotion/player`.

Onde mora: [`client/src/remotion/IntroVideo.jsx`](client/src/remotion/IntroVideo.jsx).

```
   ┌───────────────────────────────────────────────┐
   │  cena 1 (0–4s)   cromossomos deslizam pro     │
   │                  centro · logo aparece        │
   │  cena 2 (4–8s)   "causa mais herdada"         │
   │                  cromossomo gigante girando   │
   │  cena 3 (8–13s)  3 pilares: cadastro · escore │
   │                  · encaminhamento             │
   │  cena 4 (13–15s) "comece a triagem"           │
   │                  CTA + cromossomos orbitando  │
   └───────────────────────────────────────────────┘
```

Para exportar como `.mp4` (rede social, apresentação):

```bash
cd client
npx remotion render src/remotion/IntroVideo.jsx IntroVideo out/intro.mp4
```

---

## ⌬ A arquitetura

#### Monorepo com npm workspaces

```
plataforma_sindromeX_fragil/
├── client/                        React + Vite + Tailwind + Remotion
│   ├── src/
│   │   ├── pages/                 ⟵ uma página por rota
│   │   ├── components/            ⟵ design system
│   │   ├── remotion/              ⟵ composição do vídeo
│   │   ├── auth/                  ⟵ contexto JWT
│   │   └── api/                   ⟵ wrapper axios
│   └── vite.config.js             ⟵ proxy /api → :3001
│
├── server/                        Express + SQLite + Knex
│   ├── src/
│   │   ├── routes/                ⟵ auth, patients, scores, family,
│   │   │                           attachments, reports, admin
│   │   ├── score-engine.js        ⟵ cálculo ponderado por sexo
│   │   ├── auth.js                ⟵ middleware JWT
│   │   └── audit.js               ⟵ log de auditoria
│   ├── migrations/                ⟵ versionadas, reversíveis
│   ├── seeds/                     ⟵ admin + catálogo de sintomas
│   └── uploads/                   ⟵ fotos/vídeos (gitignored)
│
├── data/                          banco SQLite (gitignored)
├── scripts/setup.js               roda migrations + seeds antes do start
└── package.json                   orquestra tudo com workspaces
```

#### Stack

| Camada | Ferramenta | Por quê |
|---|---|---|
| Frontend | **React 18** + **Vite** | velocidade de dev, HMR, sem bundler complicado |
| Estilo | **TailwindCSS** + design tokens customizados | sistema de design coerente sem CSS-in-JS |
| Animação | **framer-motion** + **Remotion** | UI sutilezas + vídeo declarativo |
| Roteamento | **react-router-dom** | padrão da indústria |
| HTTP | **axios** + interceptor de token | injeta JWT automaticamente |
| Backend | **Express 4** | minimalista, fácil de extender |
| Banco | **SQLite** via **Knex** | zero instalação, migrations limpas |
| Auth | **JWT** + **bcrypt** | hash de senha + sessão sem state |
| Uploads | **multer** | fotos/vídeos pro `server/uploads/` |

#### Por que SQLite em vez de MySQL?

- **Zero instalação** — você não precisa instalar nada além do Node.
- **Migrations versionadas** — cada mudança de schema vira um arquivo em `server/migrations/`. `npm run migrate` aplica só o que falta.
- **Backup é copiar um arquivo** — `cp data/x-fragil.sqlite3 backup.sqlite3`.
- **Migração futura para Postgres/MySQL** — trocar o cliente Knex no `knexfile.js` é uma linha. As migrations não mudam.

---

## ⌬ O cálculo do escore

Cada sintoma do catálogo tem três propriedades que decidem como ele entra no cálculo:

| Propriedade | Significado |
|---|---|
| `base_weight` | peso intrínseco do sintoma (sinais físicos específicos pesam mais) |
| `applies_to` | `male` · `female` · `both` (ex: macroorquidismo só conta para meninos) |
| `category` | `fisica` · `cognitiva` · `comportamental` |

Regra implementada em [`server/src/score-engine.js`](server/src/score-engine.js):

```
para cada sintoma do catálogo:
    se applies_to ≠ sexo_do_paciente: pula
    peso = base_weight
    se paciente é F e categoria ≠ fisica:
        peso = peso × 0.7         ⟵ manifestação tipicamente mais branda
    se sintoma marcado: total += peso
    max_possível += peso

encaminhar = total ≥ limiar     ⟵ limiar configurável pelo admin (RF16)
```

O fator `0.7` para mulheres reflete que, por terem dois cromossomos X, a manifestação tende a ser mais branda — uma escolha que o admin pode revisar via UI conforme dados clínicos da ONG.

#### Catálogo padrão

| Sintoma | Categoria | Peso | Aplica-se a |
|---|---|---|---|
| Face prolongada / orelhas grandes | física | 3 | ambos |
| Macroorquidismo | física | 4 | M |
| Hipermobilidade articular | física | 2 | ambos |
| Deficiência intelectual | cognitiva | 3 | ambos |
| Dificuldade de aprendizagem | cognitiva | 2 | ambos |
| Atraso na fala | cognitiva | 2 | ambos |
| Déficit de atenção | cognitiva | 2 | ambos |
| Hiperatividade | comportamental | 2 | ambos |
| Movimentos repetitivos | comportamental | 2 | ambos |
| Evita contato visual | comportamental | 1.5 | ambos |
| Evita contato físico | comportamental | 1 | ambos |
| Agressividade / ansiedade social | comportamental | 1 | ambos |

**Limiar padrão:** 10 pontos. Total máximo: 26 (M) · ~18 (F).

> **Vale validar com a ONG.** Os pesos saíram de literatura básica; o painel admin permite ajustá-los sem mexer no código.

---

## ⌬ O banco de dados

```mermaid
erDiagram
    users ||--o{ patients : "created_by"
    users ||--o{ scores : "professional_id"
    patients ||--o{ family_members : "patient_id"
    patients ||--o{ scores : "patient_id"
    patients ||--o{ attachments : "patient_id"
    scores ||--o{ score_symptoms : "score_id"
    scores }o--|| symptoms : "via score_symptoms"
    scores }o--o| family_members : "family_member_id"
    users ||--o{ audit_log : "user_id"

    users {
        int id PK
        string name
        string email UK
        string password_hash
        string role "admin | professional"
        string profession
        string license_type
        bool active
    }
    patients {
        int id PK
        string full_name
        string cpf UK
        date birth_date
        string sex "M | F"
        string status "em_triagem | encaminhado | diagnosticado"
        int created_by FK
    }
    family_members {
        int id PK
        int patient_id FK
        string relation
        string side "materna | paterna"
        string has_diagnosis
    }
    scores {
        int id PK
        int patient_id FK
        int professional_id FK
        string respondent_type
        int family_member_id FK
        float total_score
        float threshold_used
        bool refer_to_genetic_test
    }
    symptoms {
        int id PK
        string key UK
        string label
        string category
        float base_weight
        string applies_to
    }
    score_symptoms {
        int score_id FK
        int symptom_id FK
        bool present
        float weight_applied
    }
    attachments {
        int id PK
        int patient_id FK
        string file_name
        string mime_type
        string kind "image | video"
    }
    audit_log {
        int id PK
        int user_id FK
        string action
        string entity
        text details
    }
```

Migrations em `server/migrations/` — uma por tabela, numeradas e reversíveis.

---

## ⌬ A API

Tudo vive sob `/api`. Rotas autenticadas exigem `Authorization: Bearer <jwt>`.

| Método | Rota | Quem usa | O que faz |
|---|---|---|---|
| `POST` | `/auth/login` | qualquer um | retorna `{ token, user }` |
| `POST` | `/auth/signup` | profissionais | autocadastro |
| `GET`  | `/auth/me` | autenticado | sessão atual |
| `GET`  | `/patients` | autenticado | lista, com `?search=` |
| `GET`  | `/patients/by-cpf/:cpf` | autenticado | busca direta por CPF |
| `POST` | `/patients` | autenticado | cria paciente |
| `GET`  | `/patients/:id` | autenticado | prontuário completo |
| `PATCH`| `/patients/:id` | autenticado | edita |
| `DELETE`| `/patients/:id` | autenticado | exclui |
| `GET`  | `/patients/:id/family` | autenticado | familiares |
| `POST` | `/patients/:id/family` | autenticado | adiciona familiar |
| `GET`  | `/symptoms?sex=M\|F` | autenticado | catálogo filtrado |
| `POST` | `/patients/:id/scores` | autenticado | aplica novo escore |
| `GET`  | `/scores/:id` | autenticado | detalhe do escore |
| `POST` | `/patients/:id/attachments` | autenticado | upload de foto/vídeo |
| `GET`  | `/reports/summary` | autenticado | KPIs do dashboard |
| `GET`  | `/reports/referrals?from=&to=` | autenticado | encaminhamentos por período |
| `GET`  | `/settings` | autenticado | configurações públicas |
| `GET`  | `/admin/settings` | admin | todas as configurações |
| `PATCH`| `/admin/settings` | admin | edita configurações |
| `GET`  | `/admin/professionals` | admin | lista profissionais |
| `PATCH`| `/admin/professionals/:id` | admin | ativa/desativa |
| `GET`  | `/admin/audit` | admin | log de auditoria |

---

## ⌬ Cobertura dos requisitos do PDF

| ID | Requisito | Onde está |
|---|---|---|
| RF01 | Profissional cadastra pacientes | [`PatientNew.jsx`](client/src/pages/PatientNew.jsx) + `POST /patients` |
| RF02 | Admin cadastra profissionais | [`Admin.jsx`](client/src/pages/Admin.jsx) aba *Profissionais* |
| RF03 | Registra sintomas | [`ScoreNew.jsx`](client/src/pages/ScoreNew.jsx) + tabela `score_symptoms` |
| RF04 | Novos prontuários | tabela `scores` (cada escore = uma sessão) |
| RF05 | Login | [`Login.jsx`](client/src/pages/Login.jsx) |
| RF06 | Editar paciente | `PATCH /patients/:id` |
| RF07 / RF08 | Editar / excluir atendimentos | [`PatientDetail.jsx`](client/src/pages/PatientDetail.jsx) |
| RF09 | Bloquear não autenticados | middleware `authRequired` |
| RF10 | Campos obrigatórios | `PatientNew.jsx` |
| RF11 | Busca por CPF | `PatientNew.jsx` (checagem em tempo real) |
| RF12 | Cálculo automático do escore | [`score-engine.js`](server/src/score-engine.js) |
| RF13 | Histórico cronológico | `PatientDetail.jsx` |
| RF14 | Relatórios filtrados por período | [`Reports.jsx`](client/src/pages/Reports.jsx) |
| RF15 | Autoria do registro | coluna `professional_id` em `scores` |
| RF16 | Admin configura limiar | `Admin.jsx` aba *Configurações* |
| RF17 | Admin gerencia contas | `Admin.jsx` aba *Profissionais* |
| RNF08 | Senha hash | bcrypt em `routes/auth.js` |
| RNF09 | Apenas autorizados | middleware JWT |
| RNF13 | Histórico estruturado | tabelas `scores` + `score_symptoms` |
| RNF14 | Histórico de modificações | tabela `audit_log` |

E os pedidos extras (comentário da Ina sobre acompanhantes, família e fotos):

| Pedido | Implementação |
|---|---|
| Profissionais não-médicos | enum `profession` + cadastro público |
| Múltiplos escores por paciente | tabela `scores` 1:N com `patients` |
| Quem respondeu cada escore | colunas `respondent_type`, `family_member_id`, `respondent_name` em `scores` |
| Rastrear família | tabela `family_members` + UI em `PatientDetail.jsx` |
| Fotos e vídeos | tabela `attachments` + upload via `multer` |
| Triagem antes do teste caro | escore + anexos + relatório de encaminhamentos |

---

## ⌬ Onde mexer pra cada coisa

| Quero mudar... | Vou em... |
|---|---|
| Cores e fontes | [`client/tailwind.config.js`](client/tailwind.config.js) |
| O vídeo da home | [`client/src/remotion/IntroVideo.jsx`](client/src/remotion/IntroVideo.jsx) |
| Textos da home | [`client/src/pages/Landing.jsx`](client/src/pages/Landing.jsx) |
| Catálogo de sintomas e pesos | [`server/seeds/01_initial_data.js`](server/seeds/01_initial_data.js) ou painel admin |
| Cálculo do escore (fator 0.7 para F) | [`server/src/score-engine.js`](server/src/score-engine.js) |
| Profissões na lista de cadastro | [`client/src/pages/Signup.jsx`](client/src/pages/Signup.jsx) |
| Campos do paciente | criar nova migration em `server/migrations/` |
| Limite de tamanho de upload | [`server/src/upload.js`](server/src/upload.js) (`fileSize`) |
| Tempo de expiração do JWT | [`server/src/auth.js`](server/src/auth.js) (`TOKEN_TTL`) |

---

## ⌬ Comandos úteis

```bash
npm run start         # roda tudo: migrations + servidor + cliente
npm run migrate       # aplica migrations pendentes
npm run seed          # popula dados iniciais (admin, sintomas, settings)
npm run reset-db      # apaga o banco e refaz do zero — útil em dev
```

---

## ⌬ Para você, Ina

Algumas coisas que vale você saber, fora da documentação técnica:

- **Os pesos dos sintomas saíram de literatura básica.** Antes de usar pra valer, vale validar com a ONG e ajustar via painel admin (sem mexer no código).
- **A política de senha está leve** (6 caracteres). Pra produção, aumente em [`routes/auth.js`](server/src/routes/auth.js).
- **`JWT_SECRET` está hardcoded em dev.** Antes de subir em produção, troque por uma variável de ambiente (`.env`).
- **Os uploads vão pra disco local.** Em produção, isso deveria virar S3 ou bucket equivalente com URLs assinadas.
- **Não há testes automatizados.** Pra esse tamanho, valida testando manualmente. Quando crescer, vale Vitest no client + Jest no server.

Coisas que dá pra construir em cima dessa base:

- Notificação por email quando um paciente é encaminhado
- Exportação do prontuário em PDF para enviar ao laboratório
- Modo offline para uso em unidades sem internet (PWA)
- Comparação visual entre dois escores do mesmo paciente (mãe vs. professora)
- Importação em lote de pacientes via planilha
- Integração com prontuário eletrônico do laboratório

---

<div align="center">

```
─────────────────────────────────────────────────────────────────────
        feito com cuidado para que cada teste genético da ONG
                  vá para quem mais precisa
─────────────────────────────────────────────────────────────────────
```

</div>
