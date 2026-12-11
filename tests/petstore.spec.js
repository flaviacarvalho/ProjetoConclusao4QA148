const { randomInt } = require('node:crypto');
const { test, expect } = require('@playwright/test');

test('Fluxo de venda do Bichento na Petstore', async ({ request }) => {
  const pet = {
    id: Date.now() * 1000 + randomInt(1000),
    name: 'Bichento',
    category: { name: 'Gato' },
    photoUrls: [],
    status: 'available',
  };
  const userId = Date.now() * 1000 + randomInt(1000);
  const username = `hermione_granger_${userId}`;
  const usuaria = {
    id: userId,
    username,
    firstName: 'Hermione',
    lastName: 'Granger',
    email: `${username}@example.com`,
    password: 'SenhaFicticia148!',
  };

  const petCadastrado = await test.step('4.1 – Cadastrar o gato Bichento', async () => {
    const resposta = await request.post('pet', { data: pet });
    expect(resposta.status(), 'HTTP do cadastro do Bichento').toBe(200);
    const cadastro = await resposta.json();

    expect(cadastro).toMatchObject(pet);
    return cadastro;
  });

  await test.step('4.2 – Cadastrar a usuária Hermione Granger', async () => {
    const resposta = await request.post('user', { data: usuaria });
    expect(resposta.status(), 'HTTP do cadastro de Hermione').toBe(200);
    const confirmacao = await resposta.json();
    expect(confirmacao.message).toMatch(/\S/);

    const consulta = await request.get(`user/${username}`);
    expect(consulta.status(), 'HTTP da consulta de Hermione').toBe(200);
    expect(await consulta.json()).toMatchObject({
      id: userId,
      username,
      firstName: usuaria.firstName,
      lastName: usuaria.lastName,
      email: usuaria.email,
    });
  });

  const ordemCriada = await test.step('4.3 – Criar a ordem de venda do Bichento', async () => {
    const ordem = {
      id: randomInt(1, 11), // A consulta de ordens aceita IDs de 1 a 10.
      petId: petCadastrado.id,
      quantity: 1,
      status: 'placed',
      complete: false,
    };

    // O modelo Order da Petstore não possui campo para a pessoa compradora.
    const resposta = await request.post('store/order', { data: ordem });
    expect(resposta.status(), 'HTTP da criação da ordem').toBe(200);
    const cadastro = await resposta.json();
    console.log(`4.3 – Ordem ${cadastro.id}, pet ${cadastro.petId}, status ${cadastro.status}, complete ${cadastro.complete}`);
    expect(cadastro).toMatchObject(ordem);
    return cadastro;
  });

  await test.step('4.4 – Consultar o status do Bichento após a venda', async () => {
    const resposta = await request.get(`pet/${petCadastrado.id}`);
    expect.soft(resposta.status(), 'HTTP da consulta do Bichento').toBe(200);
    if (resposta.status() !== 200) return;

    const consulta = await resposta.json();
    console.log(`4.4 – HTTP ${resposta.status()}, status do Bichento: ${consulta.status}`);
    expect.soft(consulta).toMatchObject({ id: petCadastrado.id, name: pet.name });
    expect.soft(consulta.status, 'Status esperado após a venda').toBe('sold');
  });

  await test.step('4.5 – Consultar a ordem de venda do Bichento', async () => {
    const resposta = await request.get(`store/order/${ordemCriada.id}`);
    expect(resposta.status(), 'HTTP da consulta da ordem').toBe(200);
    const consulta = await resposta.json();
    console.log(`4.5 – HTTP ${resposta.status()}, ordem ${consulta.id}, status ${consulta.status}, complete ${consulta.complete}`);
    expect(consulta).toMatchObject({
      id: ordemCriada.id,
      petId: ordemCriada.petId,
      quantity: ordemCriada.quantity,
      status: ordemCriada.status,
      complete: ordemCriada.complete,
    });
  });
});
