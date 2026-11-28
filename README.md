# 🔥 Brasa Burguer – Cardápio digital

Site de cardápio para lanchonete, feito como Projeto Integrador do curso técnico em Desenvolvimento de Sistemas (CETI Leonardo da Dores).

O cliente vê o cardápio por categorias, monta o pedido em um carrinho e envia tudo pronto para o WhatsApp da lanchonete.

## Funcionalidades

- Cardápio por categorias (Clássicos, Bacon e Cheddar, Especiais, Completos, Combos, Porções e Bebidas) e busca por nome ou ingrediente
- Personalização dos lanches (ponto da carne e extras)
- Carrinho com quantidades, subtotal, taxa de entrega e total
- Entrega ou retirada, com nome, endereço, forma de pagamento e troco
- Mensagem de pedido formatada, enviada pelo WhatsApp
- Aviso de loja aberta ou fechada, conforme o horário
- Funciona no celular e no computador

## Tecnologias

HTML, CSS e JavaScript puro (sem frameworks e sem instalação).

## Estrutura

```
brasa-burguer/
├── index.html        # estrutura da página
├── css/style.css     # visual
├── js/
│   ├── config.js     # dados da lanchonete (WhatsApp, horário, taxa...)
│   ├── cardapio.js   # itens e preços do cardápio
│   └── app.js        # carrinho, busca e envio do pedido
└── img/              # logo e fotos dos produtos
```

## Como rodar

Baixe o projeto e abra o `index.html` no navegador. Não precisa de servidor.

## Como editar

- **Telefone, endereço, Instagram, horário e taxa:** `js/config.js`
- **Preços, nomes, descrições e novos itens:** `js/cardapio.js` (coloque a foto em `img/`)
- **Cores e visual:** variáveis no começo do `css/style.css`

## Publicar (GitHub Pages)

Em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`. O site fica em `https://SEU-USUARIO.github.io/brasa-burguer/`.

## Observações

- As fotos dos produtos são ilustrativas.
- Projeto escolar, sem fins comerciais.
