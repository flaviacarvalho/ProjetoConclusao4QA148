# Planejamento — Projeto de Conclusão 4

Iterasys · Turma 148 · Automação API com Playwright

## Enunciado oficial

> Utilizando o Playwright, crie um projeto que realize os seguintes testes:
>
> 4.1 – Cadastre o gato "Bichento".
>
> 4.2 – Cadastre a usuária "Hermione Granger".
>
> 4.3 – Venda o "Bichento" para a "Hermione Granger".
>
> 4.4 – Consulte o status do animal após a venda.
>
> 4.5 – Consulte a ordem de venda do animal.
>
> Grave um vídeo mostrando a execução dos testes através do Loom ou similar. Suba o projeto no GitHub.
>
> Mantenha o projeto executável e o vídeo dos itens 4.1 a 4.5. Confira se os links permitem visualizar os entregáveis.

No campo de resposta da Iterasys, informe os dois links completos em linhas separadas, identificados como **Vídeo** e **Projeto no GitHub**.

## Diretrizes

- Usar JavaScript, o recurso `request` do Playwright e a Swagger Petstore v2. [Swagger Petstore v2](https://petstore.swagger.io/v2/swagger.json)
- Manter o código simples, natural, objetivo, legível e profissional, com foco no aprendizado e nas práticas do dia a dia.
- Evitar sofisticação, abstrações e dependências desnecessárias. A estrutura é de testes de API e dispensa navegador, Cucumber e Page Objects.
- Economizar franquia reaproveitando arquivos relevantes e evitando análises repetitivas. Consultar projetos anteriores somente para leitura e fazer alterações na pasta do Projeto 4.
- Preservar as falhas observadas. Validar o status retornado pela API sem alterar artificialmente o animal e executar o item 4.5 mesmo quando a validação do status em 4.4 falhar.
- A revisão dos arquivos `tests/petstore.spec.js`, `README.md` e `PLANEJAMENTO.md` e as etapas E2 a E5 foram aprovadas em 11/12/2026. A aprovação autorizou o início de E6 a E8. O código dos testes permanece como aprovado.
- A entrega na Iterasys fica para depois da revisão final da aluna.

## Etapas

| Etapa | Atividade | Estado |
| --- | --- | --- |
| E1 | Análise do enunciado | Concluída previamente |
| E2 | Análise e reaproveitamento | Concluída |
| E3 | Configuração do projeto | Concluída |
| E4 | Implementação | Concluída |
| E5 | Execução, validação e revisão do código | Execução inicial e revisão local concluídas, com falha de negócio registrada no item 4.4 |
| E6 | Documentação e gravação do vídeo | Concluída |
| E7 | Publicação no GitHub | Concluída |
| E8 | Revisão final e conferência dos links | Concluída. Aguardando revisão final da aluna antes da entrega na Iterasys |

## E2 — Arquivos consultados e reaproveitamento

| Projeto ou exercício | Arquivos consultados | Uso no Projeto 4 |
| --- | --- | --- |
| Projeto 2 | `package.json`, `.gitignore`, `scripts/compra.cjs` | CommonJS, comando `npm test`, versão 1.64.1 do Playwright, exclusão de arquivos gerados e identificação clara das validações. |
| Projeto 3 | `ProjetoConclusao3QA148.postman_collection.json`, `README.md` | Endpoints, dados fictícios, sequência, retomada dos IDs entre requisições, validações HTTP e regra de negócio `sold`. Os resultados prévios orientaram a comparação. |
| Booking148 | `tests/booking.spec.js` | Uso do `request` do Playwright com `expect` e aproveitamento do ID retornado pelo cadastro. |
| PetStore148 | `package.json`, `playwright.config.js`, `tests/example.spec.js` | Conferência da estrutura do Playwright Test. O exemplo existente cobre navegação e serviu apenas como referência de configuração. |

## E3 e E4 — Estrutura e fluxo

- `tests/petstore.spec.js` contém um cenário sequencial com cinco blocos `test.step`. O item 4.2 confirma os dados persistidos de Hermione com uma consulta adicional.
- `playwright.config.js` concentra a URL base, o cabeçalho `Accept` e a listagem de etapas no terminal.
- `package.json` define `npm test` e fixa o Playwright Test. `package-lock.json` permite reinstalar com `npm ci`.
- `.gitignore` ignora dependências e relatórios gerados. `README.md` contém as instruções de execução local. `PLANEJAMENTO.md` registra o escopo, as etapas e a execução inicial.
- O animal e a usuária recebem IDs baseados no horário em milissegundos e em um sufixo aleatório. O nome de usuário inclui seu ID. A ordem recebe um ID aleatório de 1 a 10, faixa documentada para a consulta. A faixa curta admite colisões na API compartilhada. [Contrato da Petstore](https://petstore.swagger.io/v2/swagger.json)

## E5 — Execução inicial em 11/12/2026

A primeira tentativa de `npm test` parou no item 4.1 por falha de DNS no ambiente restrito (`ENOTFOUND`). A execução com acesso à rede percorreu os cinco itens e foi concluída em 3,7 s.

| Item | HTTP | Resultado observado |
| --- | --- | --- |
| 4.1 — Cadastrar Bichento | 200 | Cadastro confirmado com ID `1796997584049833`, categoria `Gato` e status `available`. |
| 4.2 — Cadastrar Hermione Granger | 200 no POST e no GET | Mensagem de cadastro retornada e identidade confirmada por consulta. |
| 4.3 — Criar a ordem | 200 | Ordem `1` criada para Bichento, com quantidade `1`, status `placed` e `complete: false`. |
| 4.4 — Consultar o status do Bichento | 200 | Identidade confirmada. A expectativa de negócio `sold` falhou com o valor `available`. |
| 4.5 — Consultar a ordem | 200 | Ordem `1` consultada e conferida com os dados da criação, incluindo `placed` e `complete: false`. |

O Playwright reportou **1 cenário reprovado** e encerrou com código **1**. A asserção `expect.soft` preservou a falha de 4.4 e permitiu a execução de 4.5. O contrato de `Order` não possui campo para vincular Hermione como compradora. O pedido permaneceu em aberto, então esta execução, por si só, não confirma um defeito da API. [Contrato da Petstore](https://petstore.swagger.io/v2/swagger.json)

A revisão local confirmou a sintaxe dos dois arquivos JavaScript, a reinstalação pelo lockfile com `npm ci` usando o cache e a descoberta de um cenário com `npm test -- --list`.

## E6 — Execução gravada em 11/12/2026

O vídeo mostra o código dos testes e a saída da execução real de `npm ci` e `npm test`, em velocidade normal. A API retornou HTTP 200 em todas as requisições. As validações de 4.1, 4.2 e 4.3 passaram. Em 4.4, o Bichento retornou `available` quando o teste esperava `sold`. O item 4.5 foi executado e confirmou a ordem `9`, com `placed` e `complete: false`. O Playwright registrou um cenário reprovado e retornou código `1`.

O comportamento observado na execução gravada também ocorreu na primeira rodada deste projeto e no Projeto de Conclusão 3 com Postman. [Resultados no Postman](https://github.com/flaviacarvalho/ProjetoConclusao3QA148#resultados)

## E7 — Publicação no GitHub

O repositório `flaviacarvalho/ProjetoConclusao4QA148` é público. A branch `main` contém os arquivos do projeto, a página `video.html` e o MP4. O vídeo tem 1min18s e está disponível pelo GitHub Pages. O README inclui o link para o player. [Repositório](https://github.com/flaviacarvalho/ProjetoConclusao4QA148) · [Vídeo](https://flaviacarvalho.github.io/ProjetoConclusao4QA148/video.html)

## E8 — Revisão final

- O ZIP público foi baixado sem autenticação e conferido. Contém o código, a configuração, o manifesto de dependências, o lockfile, os documentos e os dois arquivos do vídeo. A cópia baixada instalou com `npm ci` e apresentou um cenário em `npm test -- --list`.
- O player e o MP4 responderam com HTTP 200 sem autenticação. O MP4 público é idêntico ao local e foi decodificado integralmente. O vídeo e o README registram o mesmo resultado para os itens 4.1 a 4.5.
- O código aprovado foi preservado. Os projetos anteriores foram consultados somente para leitura.

### Links para a Iterasys

- Vídeo — [https://flaviacarvalho.github.io/ProjetoConclusao4QA148/video.html](https://flaviacarvalho.github.io/ProjetoConclusao4QA148/video.html)
- Projeto no GitHub — [https://github.com/flaviacarvalho/ProjetoConclusao4QA148](https://github.com/flaviacarvalho/ProjetoConclusao4QA148)
