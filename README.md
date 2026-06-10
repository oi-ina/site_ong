<div align="center">

# X Frágil

#### Plataforma colaborativa de triagem clínica para a **Síndrome do X Frágil**

*Para a ONG e os profissionais que tentam, contra todos os custos do teste genético, identificar quem realmente precisa ser testado.*

[![feita com](https://img.shields.io/badge/feita_com-React_+_Node_+_SQLite-5b3df5?style=for-the-badge)](#)
[![intro animada](https://img.shields.io/badge/intro_animada-Remotion-fb7185?style=for-the-badge)](#)
[![banco zero-config](https://img.shields.io/badge/banco-SQLite_via_migrations-10b981?style=for-the-badge)](#)

</div>

---

## ✨ Para a Ina (e para qualquer um que clonar isso)

```bash
git clone <este repo>
cd novo_projeto
npm install
npm run start
```

Abra **http://localhost:5173** no navegador. É só isso. Nada de instalar MySQL, nada de Workbench, nada de configurar conexão. O banco é um arquivo `data/x-fragil.sqlite3` que é criado automaticamente na primeira execução pelas migrations.

> **Credenciais prontas para teste:**
> - Admin: `admin@xfragil.local` / `admin123`
> - Profissional: `ina@xfragil.local` / `ina123`

---

## 🎯 O que essa plataforma faz

Resumo da conversa com a Ina e da especificação do PDF:

> *"Essa plataforma na verdade é pra ser um facilitador para compreensão se as características do paciente realmente estão de acordo com a doença, porque muitas vezes ela é confundida com autismo e também muitos médicos mandam pra ONG pessoas que tem suspeita, mas são suspeitas equivocadas..."*

A plataforma resolve exatamente isso. Ela:

1. **Permite cadastro multiprofissional** — médicos, pedagogos, fonoaudiólogos, psicólogos, terapeutas ocupacionais, voluntários da ONG. Quem está perto da criança pode contribuir com a triagem.
2. **Calcula um escore de risco** automaticamente, ponderado pelo sexo do paciente (X Frágil afeta meninos mais severamente).
3. **Aceita múltiplos escores por paciente**, porque cada acompanhante pode reportar comportamentos diferentes — a mãe, o professor, a avó, todos podem responder e o sistema guarda cada sessão separadamente.
4. **Mapeia familiares** para rastreamento genético. Quando o teste confirma X Frágil, parentes próximos provavelmente também carregam a mutação.
5. **Aceita upload de fotos e vídeos** — hiperelasticidade nos dedos, face alongada, comportamento. Evidência visual ajuda a ONG a decidir o encaminhamento.
6. **Sugere encaminhamento ao teste genético** quando o escore ultrapassa um limiar configurável pelo admin — evitando gastar dinheiro da ONG com testes equivocados.
7. **Registra tudo num log de auditoria** com hash de senhas e controle de perfil (RNF08, RNF09, RNF10, RNF14).

---

## 🗺 Mapa rápido das telas

| Rota | O que tem ali |
|---|---|
| `/` | Landing page com vídeo Remotion animado explicando a sindrome |
| `/login`, `/cadastro` | Autenticação de profissional |
| `/dashboard` | KPIs e encaminhamentos recentes |
| `/pacientes` | Lista + busca por nome ou CPF |
| `/pacientes/novo` | Cadastro de paciente (detecta CPF duplicado) |
| `/pacientes/:id` | Prontuário: dados, familiares, escores, anexos |
| `/pacientes/:id/escore` | Wizard de aplicação do escore com preview em tempo real |
| `/relatorios` | Lista de encaminhados por período, exporta CSV |
| `/admin` | Configurações da ONG, profissionais, log de auditoria (somente admin) |

---

## 🧱 Arquitetura

```
novo_projeto/
├── client/                # React + Vite + Tailwind + Remotion (porta 5173)
│   └── src/
│       ├── pages/         # uma por rota
│       ├── components/    # design system (Button, Card, Input, ScoreMeter, ...)
│       ├── remotion/      # composição do vídeo intro
│       └── auth/          # AuthContext com token JWT
│
├── server/                # Express + SQLite + Knex (porta 3001)
│   ├── src/
│   │   ├── routes/        # auth, patients, scores, family, attachments, reports, admin
│   │   ├── score-engine.js # cálculo ponderado por sexo
│   │   └── auth.js        # middleware JWT
│   ├── migrations/        # uma por tabela — versionadas, reversíveis
│   ├── seeds/             # dados iniciais (admin, catálogo de sintomas, settings)
│   └── uploads/           # arquivos enviados (gitignored)
│
├── data/                  # banco SQLite mora aqui (gitignored)
└── scripts/setup.js       # roda migrations + seeds antes do `npm start`
```

### Por que SQLite + Knex em vez de MySQL?

- **Zero instalação local** — você não precisa instalar nada além do Node.
- **Migrations versionadas** — cada mudança de schema vira um arquivo em `server/migrations/`. Você roda `npm run migrate` e ele aplica só o que falta. Conforme você pediu: *"use migrations and node"*.
- **Backup é copiar um arquivo** — `cp data/x-fragil.sqlite3 backup.sqlite3`.
- **Migração para Postgres/MySQL no futuro** — Knex troca o cliente trocando uma linha do `knexfile.js`. Os arquivos de migração não mudam.

### Por que Remotion?

A landing page tem um vídeo animado que explica a síndrome e o fluxo da plataforma. Foi tudo construído em código React (não tem arquivo `.mp4` no repo). Olhe `client/src/remotion/IntroVideo.jsx` — ali está a sequência de cenas, com animação dos cromossomos X, transições e CTA.

---

## 🧮 Como o escore é calculado

O catálogo de sintomas vive na tabela `symptoms` (você pode editar pesos no painel admin). Cada sintoma tem:

- **`base_weight`** — peso intrínseco do sintoma (sinais físicos específicos pesam mais)
- **`applies_to`** — `male`, `female` ou `both` (ex: macroorquidismo só conta para meninos)
- **`category`** — `fisica`, `cognitiva` ou `comportamental`

A regra implementada em [`server/src/score-engine.js`](server/src/score-engine.js):

```
para cada sintoma marcado:
  peso = base_weight
  se paciente é F e a categoria != "fisica":  peso *= 0.7
  total += peso

refere para teste se total >= limiar (configurável pelo admin)
```

O fator 0.7 para mulheres reflete que, por terem dois cromossomos X, a manifestação tende a ser mais branda. Isso é discutível e o admin pode ajustar via UI.

---

## 🔐 Segurança

- Senhas armazenadas com **bcrypt** (10 rounds).
- Sessões com **JWT** (expira em 12h).
- Todas as rotas `/api/*` (exceto `/auth/login` e `/auth/signup`) exigem token válido.
- Rotas administrativas (`/api/admin/*`) verificam `role: 'admin'` no token.
- Log de auditoria registra `create`, `update`, `delete`, `login` em todas as entidades sensíveis.

Para **produção**, troque:
1. `JWT_SECRET` (`server/src/auth.js`) — defina no `.env` em vez de hardcoded.
2. Senha do admin padrão.
3. `uploads/` para um bucket S3 ou similar (com URLs assinadas, não públicas).

---

## 🧪 Comandos úteis

```bash
npm run start         # roda tudo (backend + frontend + setup do banco)
npm run migrate       # aplica migrations pendentes
npm run seed          # popula dados iniciais (admin, sintomas, settings)
npm run reset-db      # apaga o banco e refaz do zero — útil em desenvolvimento
```

---

## 📋 Cobertura dos requisitos do PDF

Resumo da rastreabilidade entre o que o documento pedia e onde está implementado:

| ID | Requisito | Onde |
|---|---|---|
| RF01 | Profissional cadastra pacientes | `PatientNew.jsx` + `POST /api/patients` |
| RF02 | Admin cadastra profissionais | `Admin.jsx` aba *Profissionais* + `POST /api/admin/professionals` |
| RF03 | Registra sintomas | `ScoreNew.jsx` + tabela `score_symptoms` |
| RF04 | Novos prontuários | tabela `scores` (cada escore = uma sessão) |
| RF05 | Login | `Login.jsx` + `POST /api/auth/login` |
| RF06 | Editar paciente | `PATCH /api/patients/:id` |
| RF07/RF08 | Editar/excluir atendimentos | `PatientDetail.jsx` |
| RF09 | Bloquear não autenticados | middleware `authRequired` |
| RF10 | Campos obrigatórios do paciente | `PatientNew.jsx` |
| RF11 | Busca por CPF | `PatientNew.jsx` (checagem em tempo real) + `GET /api/patients/by-cpf/:cpf` |
| RF12 | Cálculo automático do escore | `server/src/score-engine.js` |
| RF13 | Histórico cronológico | `PatientDetail.jsx` |
| RF14 | Relatórios filtrados por período | `Reports.jsx` + `GET /api/reports/referrals` |
| RF15 | Autoria do registro | coluna `professional_id` em `scores` |
| RF16 | Admin configura limiar | `Admin.jsx` aba *Configurações* |
| RF17 | Admin gerencia contas | `Admin.jsx` aba *Profissionais* (ativar/desativar) |
| RNF08 | Senha hash | `bcrypt` em `routes/auth.js` |
| RNF09 | Apenas autorizados | middleware JWT |
| RNF13 | Estrutura para histórico | tabelas `scores`, `score_symptoms` |
| RNF14 | Histórico de modificações | tabela `audit_log` |

E os pedidos extras da Ina (do comentário sobre múltiplos respondentes, familiares, fotos):

| Pedido | Implementação |
|---|---|
| Profissionais não-médicos | enum `profession` em `users` + cadastro público (`Signup.jsx`) |
| Múltiplos escores por paciente | tabela `scores` 1:N com `patients` |
| Quem respondeu cada escore | colunas `respondent_type`, `family_member_id`, `respondent_name`, `respondent_relation` em `scores` |
| Rastrear família | tabela `family_members` + UI em `PatientDetail.jsx` |
| Fotos e vídeos | tabela `attachments` + upload via `multer` + grid no prontuário |
| Triagem antes do teste caro | resultado do escore + anexos visíveis na tela `Reports.jsx` orientam a decisão |

---

## 🤝 Próximos passos sugeridos

Coisas que dá pra fazer em cima dessa base:

- Notificações por email quando um paciente é encaminhado
- Exportação do prontuário completo em PDF para enviar ao laboratório
- Modo offline para uso em unidades sem internet (PWA)
- Comparação visual entre dois escores do mesmo paciente (mãe vs. professora, por exemplo)
- Importação em lote de pacientes via planilha

---

<div align="center">

*Feito com cuidado para que cada teste genético da ONG vá para quem mais precisa.*

</div>
