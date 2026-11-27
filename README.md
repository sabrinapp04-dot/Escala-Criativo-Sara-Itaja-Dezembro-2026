# Escala Criativo

Site da equipe Criativo: escala do mês, "minha escala" por pessoa, checklist de cada função e avisos.

## Arquivos

- `index.html`: o site (não precisa mexer).
- `escala.js`: os dados. É o único arquivo para editar todo mês.

## Como atualizar a escala

1. Abra o `escala.js`.
2. Em `config`, coloque o nome da igreja, o nome do líder e o WhatsApp (só números: 55 + DDD + número). Mude `exemplo` para `false`.
3. Em `funcoes`, ajuste as funções e os checklists. A chave (`som`, `projecao`...) é o que liga a função à pessoa na escala.
4. Em `meses`, crie o mês novo com a chave `"AAAA-MM"` e liste os cultos:

```js
"2027-01": [
  { data: "2027-01-03", horario: "19:00", culto: "Culto de Domingo",
    obs: "Opcional: recado que aparece no culto",
    equipe: { som: "Bruno", projecao: "Ana", transmissao: "Daniel" } }
]
```

Pode deixar os meses antigos no arquivo: o site abre sempre no mês do próximo culto, e as setas trocam de mês.

## Como publicar na Vercel

1. Crie um repositório no GitHub e envie os arquivos `index.html`, `escala.js` e este README.
2. Na Vercel: Add New → Project → escolha o repositório → Deploy.
3. Para atualizar, edite o `escala.js` direto no GitHub (ícone de lápis) e salve. A Vercel publica sozinha em menos de um minuto.

## Observações

- O checklist marcado fica salvo no celular de cada pessoa (não aparece para os outros).
- "Pôr na agenda" abre o Google Agenda com o horário de chegada já preenchido.
- "Pedir troca" abre o WhatsApp do líder com a mensagem pronta.
