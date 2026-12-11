# Projeto de Conclusão 4 — Automação de API com Playwright

Projeto da Iterasys, turma 148. O cenário cadastra o gato Bichento e Hermione Granger, cria uma ordem para o gato e consulta o animal e a ordem. [Swagger Petstore v2](https://petstore.swagger.io/v2/swagger.json)

[Vídeo da execução dos itens 4.1 a 4.5](https://flaviacarvalho.github.io/ProjetoConclusao4QA148/video.html)

## Execução local

Na pasta do projeto, com Node.js 20 ou superior, npm e acesso à internet, execute os comandos abaixo. O Playwright envia as requisições diretamente à API pelo recurso `request`.

```sh
npm ci
npm test
```

O terminal mostra os itens 4.1 a 4.5 em ordem. A validação do status no item 4.4 usa `expect.soft`, que registra a divergência como falha e permite executar o item 4.5.

## Resultados da execução gravada

Em 11/12/2026, todas as requisições retornaram HTTP 200.

| Item | Esperado | Obtido |
| --- | --- | --- |
| 4.1 — Cadastrar Bichento | Bichento cadastrado como `available` | Cadastro confirmado com categoria `Gato` e status `available`. |
| 4.2 — Cadastrar Hermione Granger | Confirmação do cadastro e dados corretos na consulta | Cadastro e dados de Hermione confirmados. |
| 4.3 — Criar a ordem | Ordem para Bichento com quantidade `1`, status `placed` e `complete: false` | Ordem `9` criada com os dados esperados. |
| 4.4 — Consultar o status do Bichento | Status `sold` após a venda | Retornou `available`. A validação falhou. |
| 4.5 — Consultar a ordem | Mesmos dados da ordem criada | Ordem `9` confirmada com `placed` e `complete: false`. |

O Playwright executou os cinco itens, reportou um cenário reprovado e encerrou com código `1`. A primeira execução local e o Projeto de Conclusão 3, feito com Postman, observaram o mesmo comportamento da API. [Resultados no Postman](https://github.com/flaviacarvalho/ProjetoConclusao3QA148#resultados)

O modelo `Order` associa o pedido ao animal por `petId` e não possui campo para a compradora. A API é pública e compartilhada. Os IDs do animal e da usuária são gerados a cada execução. A consulta de ordens usa a faixa de 1 a 10, sujeita a colisões. [Contrato da Petstore](https://petstore.swagger.io/v2/swagger.json)
