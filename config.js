/* ===== Configurações da lanchonete (edite aqui) ===== */
const CFG = {
  nome: 'Brasa Burguer',
  whats: '5586998251261',    // WhatsApp: país + DDD + número, só dígitos
  instagram: 'brasaburguer', // ⚠ TROQUE: @ da lanchonete, sem o @
  endereco: 'Rua Exemplo, 123 – Centro, Esperantina – PI', // ⚠ TROQUE pelo endereço real
  dias: 'Todos os dias',
  open: [18, 0],             // abre às 18h00
  close: [23, 30],           // fecha às 23h30
  fee: 8,                    // taxa de entrega (R$)
  tempoEntrega: '40 a 60 min',
  tempoRetirada: '20 a 30 min'
};

// Ordem das categorias no cardápio
const CATS = ['Clássicos', 'Bacon e Cheddar', 'Especiais', 'Completos', 'Combos', 'Porções', 'Bebidas'];

// Opções da tela de personalização dos lanches
const PONTOS = ['Mal passada', 'Ao ponto', 'Ao ponto para bem', 'Bem passada'];
const EXTRAS = [
  { n: 'Ovo', p: 3 }, { n: 'Carne', p: 6 }, { n: 'Bacon', p: 4 }, { n: 'Calabresa', p: 3 },
  { n: 'Picles', p: 2 }, { n: 'Queijo cheddar', p: 2 }, { n: 'Geleia de pimenta', p: 4 },
  { n: 'Cebola caramelizada', p: 3 }
];
