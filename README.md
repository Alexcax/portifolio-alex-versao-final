# Portfólio de Alexsander

Portfólio profissional de um estudante de Engenharia da Computação com foco em desenvolvimento Full Stack. Apresenta habilidades, projetos, estudos de caso Finance+ e Clínica Integrada e acesso ao perfil do GitHub.

## Acesso
- [Código-fonte](https://github.com/Alexcax/portifolio-alex-versao-final)
- Deploy: https://portifolio-alex-versao-final.vercel.app

## Tecnologias
React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Context API, Fetch API, localStorage e ESLint.

## Executar localmente
Use Node.js 22.12 ou superior na linha 22.
```bash
git clone https://github.com/Alexcax/portifolio-alex-versao-final.git
cd portifolio-alex-versao-final
npm install
npm run dev
```
Validação: `npm run lint`, `npm run typecheck`, `npm run build` e `npm run preview`.

## Arquitetura
- components: Header, Footer, Layout, Button, Card e Art.
- pages: Home, About, Skills, Projects, Contact, FinanceCase, ClinicCase.
- services: acesso à API pública do GitHub.
- contexts: estado global do tema.
- hooks: acesso reutilizável ao tema.

## Funcionalidades
Rotas /, /about, /skills, /projects, /projects/finance-plus, /projects/clinica-integrada e /contact. Tema persistido localmente. Perfil público consultado via API do GitHub, sem listar repositórios. A API pode limitar requisições anônimas. O formulário de newsletter é demonstrativo e o e-mail de contato é provisório.

## Publicação
Na Vercel, importe o repositório, deixe Root Directory na raiz (./), use Vite, comando npm install, build npm run build e saída dist. O vercel.json configura fallback SPA. Na Netlify, use a raiz e saída dist; public/_redirects configura o fallback.

## Capturas de tela
Desktop
<img width="1854" height="1007" alt="image" src="https://github.com/user-attachments/assets/be8247a4-c9a2-4b84-b278-0d949cecc364" />

Mobile

<img width="720" height="1600" alt="WhatsApp Image 2026-12-13 at 11 25 44 PM" src="https://github.com/user-attachments/assets/9ecb031b-2c64-40cf-a38e-5710c6bf2b90" />



## Validação
O workflow do GitHub Actions executa lint, typecheck e build. Antes da entrega final, confirmar resultado, testar navegação direta e atualização de cada rota, tema persistido, API e layout em desktop e mobile no deploy.

## Reflexão — organização do código
Separar pages, components e services reduz o acoplamento, facilita a manutenção e permite reutilizar elementos sem duplicar código. As páginas compõem a interface, os componentes encapsulam elementos reutilizáveis e os serviços concentram a comunicação com APIs. Isso facilita testes, evolução e colaboração em projetos maiores.

## Reflexão — documentação e publicação
Um projeto documentado e publicado demonstra capacidade de concluir o ciclo de desenvolvimento e permite que recrutadores avaliem o resultado real, a organização e as decisões técnicas. O README costuma ser o primeiro contato com o repositório: explica o objetivo, as tecnologias, como executar o projeto e onde acessar a demonstração. Uma documentação clara reduz barreiras para avaliar e reproduzir o trabalho.

## Projetos em destaque
- Finance+: organização financeira.
- [Clínica Integrada](https://projeto-clinica-delta.vercel.app): protótipo acadêmico para consulta de serviços e solicitações de agendamento.
- [Perfil GitHub](https://github.com/Alexcax).
