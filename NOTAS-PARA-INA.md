# Notas pra você, Ina

Oi! Esse arquivo é pra te orientar com o que mudou e onde mexer.

## Como rodar (o caminho mais curto)

```bash
cd novo_projeto       # ou o nome que você der pra pasta clonada
npm install           # instala tudo de uma vez (cliente e servidor)
npm run start         # sobe o backend + frontend + cria o banco
```

Vai abrir em **http://localhost:5173**. Logue com `admin@xfragil.local` / `admin123` ou crie sua conta clicando em "Criar conta" na home.

## O que mudou em relação à sua tentativa anterior

| Antes | Agora | Por quê |
|---|---|---|
| MySQL + Workbench | SQLite com Knex migrations | Zero instalação. O banco é um arquivo. Quando crescer, migrations já existem pra trocar pra Postgres trocando uma linha. |
| EJS server-rendered | React com Vite + Tailwind | UI rica, hot reload, navegação sem recarregar a página. |
| Sem vídeo | Vídeo introdutório com Remotion na landing | Você pediu Remotion. É 100% código (sem .mp4), animado em React. |
| `mysql/promise` quebrado | API REST limpa | Cada coisa numa rota separada em `server/src/routes/`. |
| `npm run dev` só backend | `npm run start` roda tudo | Setup do banco + servidor + cliente, tudo em um comando. |

## Onde mexer pra cada coisa

| Quero mudar... | Vou em... |
|---|---|
| As cores e fontes | `client/tailwind.config.js` |
| O vídeo da home | `client/src/remotion/IntroVideo.jsx` |
| O texto da home | `client/src/pages/Landing.jsx` |
| A lista de sintomas e os pesos | `server/seeds/01_initial_data.js` (depois `npm run reset-db`) ou direto no painel admin |
| O cálculo do escore (regra do 0.7 para mulheres) | `server/src/score-engine.js` |
| Quais profissões aparecem no cadastro | `client/src/pages/Signup.jsx` (constante `PROFISSOES`) |
| Quais campos o paciente tem | migration `20260601000002_patients.js` (crie uma nova migration pra alterar) |

## Sobre o vídeo do Remotion

O `IntroVideo.jsx` define 4 cenas em sequência. Cada cena é um componente React puro, mas usa hooks especiais do Remotion (`useCurrentFrame`, `interpolate`, `spring`) pra fazer a animação acontecer quadro a quadro. Você não renderiza pra um arquivo de vídeo — o `@remotion/player` toca a composição em loop direto no navegador.

Se quiser **exportar pra um .mp4** (pra usar em redes sociais, por exemplo), instale o pacote `@remotion/cli` e rode:

```bash
npx remotion render src/remotion/IntroVideo.jsx IntroVideo out/intro.mp4
```

(Isso ainda não está configurado, mas é só adicionar quando quiser.)

## Sobre os pesos do escore

Eu chutei os pesos com base em literatura básica (sinais físicos específicos pesam mais, comportamentos que se confundem com TEA pesam menos). **Isso precisa ser validado com a ONG**. O painel admin permite editar cada peso sem mexer no código.

## Sobre o "respondente" do escore

Esse foi o pedido mais importante seu: cada escore guarda *quem respondeu*. Os tipos são:

- `profissional` — você mesma, no consultório
- `familiar_cadastrado` — um familiar que já está no prontuário do paciente
- `familiar_telefone` — alguém da família que respondeu por ligação (a ONG faz isso)
- `outro` — campo livre (professora, terapeuta de outra clínica, etc.)

Quando você abre o prontuário você vê todos os escores em ordem cronológica, cada um com sua origem.

## Coisas que eu não fiz (por escolha consciente)

- **Não fiz testes automatizados** — pra esse tamanho de projeto, valida testando manualmente. Quando crescer, vale adicionar Vitest no client e Jest no server.
- **Não fiz exportação PDF** — listei como próximo passo no README.
- **Não fiz internacionalização** — tudo em português, sem framework de i18n.
- **Não fiz PWA / offline** — daria pra fazer, mas escapa do escopo da entrega inicial.

Qualquer dúvida, me chama. Boa sorte com a apresentação! 💜
