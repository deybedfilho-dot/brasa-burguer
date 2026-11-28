/* ===== Cardápio =====
   Para mudar preço, nome ou descrição, edite a linha do item.
   Para adicionar um item: copie uma linha, troque o id (único), a categoria,
   e coloque a foto na pasta img/ (campo img).
   custom:true = abre a tela de "ponto da carne" e extras ao clicar. */
const MENU = [
 {id:1,cat:'Clássicos',name:'X-Egg Bacon',desc:'Carne 100% artesanal, ovo, queijo prato, bacon, presunto, alface americana, cebola e molho especial.',price:17,tags:[],custom:true,img:'x-egg-bacon.webp'},
 {id:2,cat:'Clássicos',name:'X-Egg',desc:'Carne 100% artesanal, ovo, queijo prato, cheddar pasta, alface americana, tomate, cebola e molho.',price:16,tags:[],custom:true,img:'x-egg.webp'},
 {id:3,cat:'Clássicos',name:'X-Cheese',desc:'Carne 100% artesanal, queijo prato e todos os outros tipos de queijo, alface americana, tomate, cebola e molho.',price:17,tags:[],custom:true,img:'x-cheese.webp'},
 {id:5,cat:'Bacon e Cheddar',name:'Cheddar Bacon',desc:'Carne 100% artesanal, bacon, queijo cheddar, alface americana, cebola e molhos especiais.',price:17,tags:[],custom:true,img:'cheddar-bacon.webp'},
 {id:6,cat:'Bacon e Cheddar',name:'Master Cheddar',desc:'Carne 100% artesanal, queijo prato, queijo cheddar, creme catupiry, creme cheddar, pliques, salada e molhos especiais.',price:20,tags:[],custom:true,img:'master-cheddar.webp'},
 {id:7,cat:'Bacon e Cheddar',name:'Duplo Bacon',desc:'Carne 100% artesanal (2 carnes), bacon, 2 fatias de queijo cheddar, alface americana, cebola roxa e molhos especiais.',price:25,tags:[],custom:true,img:'duplo-bacon.webp'},
 {id:8,cat:'Especiais',name:'X-Frango',desc:'Carne 100% artesanal, frango desfiado, bacon, queijo prato, batata palha, catupiry, milho, salada e molho.',price:20,tags:[],custom:true,img:'x-frango.webp'},
 {id:10,cat:'Completos',name:'X-Tranqueira',desc:'Carne 100% artesanal, frango, bacon, ovo, queijo prato, queijo cheddar, presunto, milho, catupiry, salada e molhos especiais.',price:25,tags:[],custom:true,img:'x-tranqueira.webp'},
 {id:11,cat:'Especiais',name:'X-Picanha',desc:'Carne 150 g, pão brioche ou batata, 2 fatias de queijo cheddar, cebola caramelizada e molhos especiais.',price:32,tags:[],custom:true,img:'x-picanha.webp'},
 {id:13,cat:'Clássicos',name:'X-Salada',desc:'Carne 100% artesanal, queijo prato, cheddar pasta, alface americana, tomate, cebola e molho.',price:12,tags:[],custom:true,img:'x-salada.webp'},
 {id:14,cat:'Especiais',name:'X-Nordestino',desc:'Carne 100% artesanal, carne de sol, queijo prato, queijo catupiry, salada e molhos especiais.',price:25,tags:[],custom:true,img:'x-nordestino.webp'},
 {id:15,cat:'Completos',name:'X-Tudão',desc:'Carne 100% artesanal (2 carnes), frango, bacon, calabresa, 2 ovos, queijo prato, presunto, milho, ervilha, catupiry, batata palha, salada e molhos especiais.',price:40,tags:[],custom:true,img:'x-tudao.webp'},
 {id:18,cat:'Combos',name:'Combo Casal',desc:'2 X-Salada + porção de batata frita + refrigerante 2 L.',price:46,tags:['Combo'],img:'combo-casal.webp'},
 {id:19,cat:'Porções',name:'Batata frita',desc:'Porção de batata frita crocante (300 g).',price:15,tags:[],img:'batata-frita.webp'},
 {id:20,cat:'Porções',name:'Batata cheddar e bacon',desc:'Batata frita coberta com creme cheddar e bacon crocante (300 g).',price:22,tags:[],img:'batata-cheddar-e-bacon.webp'},
 {id:21,cat:'Porções',name:'Anéis de cebola',desc:'Porção com 10 anéis de cebola empanados e crocantes.',price:18,tags:[],img:'aneis-de-cebola.webp'},
 {id:22,cat:'Bebidas',name:'Refrigerante lata',desc:'350 ml, bem gelado. Informe o sabor nas observações do pedido.',price:6,tags:[],img:'refrigerante-lata.webp'},
 {id:23,cat:'Bebidas',name:'Refrigerante 2 L',desc:'Garrafa de 2 litros. Informe o sabor nas observações do pedido.',price:14,tags:[],img:'refrigerante-2-l.webp'},
 {id:24,cat:'Bebidas',name:'Suco natural',desc:'Copo de 400 ml. Pergunte os sabores do dia.',price:8,tags:[],img:'suco-natural.webp'},
 {id:25,cat:'Bebidas',name:'Água mineral',desc:'500 ml, com ou sem gás.',price:3,tags:[],img:'agua-mineral.webp'}
];
