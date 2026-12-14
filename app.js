/* ==========================================================================
   LAS ANAS | Cestas, Tábuas de Frios & Pic Nic — Interatividade Completa
   ========================================================================== */

(() => {
  'use strict';

  const OFFICIAL_LINKS = {
    bioSite: 'https://bio.site/lasanas',
    instagram: 'https://www.instagram.com/lasanascestas_etabuas/',
  };

  /* ------------------------------------------------------------------------
     1. DADOS REAIS DO CATÁLOGO (12 criações autorais)
     ------------------------------------------------------------------------ */
  const CATEGORIES = [
    { id: 'todos', label: 'Todos' },
    { id: 'cestas', label: 'Cestas & Boxes' },
    { id: 'tabuas', label: 'Tábuas & Focaccia' },
    { id: 'picnic', label: 'Pic Nic' },
    { id: 'bolos', label: 'Bolos & Afeto' },
    { id: 'datas', label: 'Datas Especiais' },
  ];

  const PRODUCTS = [
    {
      id: 'box-laco-oliva',
      category: 'cestas',
      categoryLabel: 'Cestas & Boxes',
      title: 'Box Laço Verde-Oliva & Flores',
      badge: 'Pronta Entrega',
      badgeStyle: 'is-olive',
      portion: 'Individual / Casal',
      img: 'assets/img/box-laco-oliva.jpg',
      short: 'Caixa kraft com visor transparente, laço artesanal em linho verde-oliva, cartão manuscrito, frutas vermelhas e flores naturais.',
      tags: ['Laço de Linho', 'Flores Naturais', 'Cartão Afetivo'],
      includes: [
        'Caixa kraft com visor e acabamento artesanal em linho verde-oliva',
        'Cartão oficial "Com carinho! Las Anas" personalizado com sua dedicatória',
        'Rosca doce açucarada, frios em rosas e petiscos selecionados',
        'Morangos frescos, mirtilos e flores naturais da estação',
      ],
    },
    {
      id: 'focaccia-parma',
      category: 'tabuas',
      categoryLabel: 'Tábuas & Focaccia',
      title: 'Tábua na Focaccia Parma & Gorgonzola',
      badge: 'Assinatura da Casa',
      badgeStyle: '',
      portion: 'Serve 2 a 4 pessoas',
      img: 'assets/img/focaccia-tabua-parma.jpg',
      short: 'Focaccia de fermentação natural assada com alecrim servindo gorgonzola, presunto de parma, pesto artesanal e tomate confit.',
      tags: ['Fermentação Natural', 'Queijo Gorgonzola', 'Presunto Parma'],
      includes: [
        'Base inteira de focaccia artesanal de fermentação natural com alecrim',
        'Queijo gorgonzola, queijo cremoso coroado com tomate seco e nozes',
        'Presunto de parma e rosas de salame italiano fatiadas',
        'Pesto fresco da casa finalizado para servir direto à mesa',
      ],
    },
    {
      id: 'focaccia-brie',
      category: 'tabuas',
      categoryLabel: 'Tábuas & Focaccia',
      title: 'Tábua na Focaccia Brie & Azeitonas',
      badge: 'Fermentação Natural',
      badgeStyle: '',
      portion: 'Serve 2 a 4 pessoas',
      img: 'assets/img/focaccia-tabua-brie.jpg',
      short: 'Focaccia alta e macia com brie inteiro embutido, rosas de salame, azeitonas verdes temperadas e morangos frescos.',
      tags: ['Brie Inteiro', 'Alecrim Fresco', 'Azeitonas Verdes'],
      includes: [
        'Focaccia artesanal dourada no azeite com sal marinho e alecrim',
        'Queijo brie inteiro assado na própria cavidade do pão',
        'Rosas de salame, azeitonas verdes selecionadas e morangos doces',
        'Acompanhamento perfeito para vinhos, espumantes e jantares especiais',
      ],
    },
    {
      id: 'picnic-pedido',
      category: 'picnic',
      categoryLabel: 'Pic Nic',
      title: 'Pic Nic Pôr do Sol & Pedido Especial',
      badge: 'Cenário Completo',
      badgeStyle: 'is-rose',
      portion: 'Casal / Personalizado',
      img: 'assets/img/picnic-pedido-praia.jpg',
      short: 'Cenário cinematográfico na praia ao entardecer com mesa baixa, rosas vermelhas, velas, bolo decorado, doces e almofadas vichy.',
      tags: ['Montagem Completa', 'Rosas & Velas', 'Na Areia'],
      includes: [
        'Mesa baixa em madeira + toalha e almofadões xadrez vichy rosa',
        'Arranjos de rosas vermelhas, pétalas espalhadas e velas aromáticas',
        'Bolo temático, salgados finos, docinhos e bebida resfriada no balde',
        'A equipe cuida da montagem e retirada — você só chega e vive o momento',
      ],
    },
    {
      id: 'picnic-praia-familia',
      category: 'picnic',
      categoryLabel: 'Pic Nic',
      title: 'Pic Nic Beira-Mar & Jardim',
      badge: 'Data • Local • Ocasião',
      badgeStyle: 'is-rose',
      portion: '2 a 12+ pessoas',
      img: 'assets/img/picnic-beira-mar.jpg',
      short: 'Experiência ao ar livre na praia, quintal de casa ou parque com mesa posta completa e cardápio sob medida para seu grupo.',
      tags: ['Praia ou Jardim', 'Vichy Rosa', 'Sob Medida'],
      includes: [
        'Você escolhe data, local (praia, casa, jardim ou parque) e ocasião',
        'Pães artesanais, tábua de frios, frutas da estação e quitutes doces',
        'Almofadas macias, sousplats, taças, flores naturais e cestaria',
        'Ideal para aniversários, chás, família ou encontros entre amigas',
      ],
    },
    {
      id: 'cesta-baguete-uvas',
      category: 'cestas',
      categoryLabel: 'Cestas & Boxes',
      title: 'Cesta Baguete, Espumante & Frutas',
      badge: 'Pronta Entrega',
      badgeStyle: 'is-olive',
      portion: 'Serve 2 pessoas',
      img: 'assets/img/cesta-baguete-uvas.jpg',
      short: 'Cesta charmosa com laço listrado clássico, mini espumante, baguete artesanal crocante, queijo curado, castanhas, uvas e morangos.',
      tags: ['Baguete Artesanal', 'Queijo & Castanhas', 'Laço P&B'],
      includes: [
        'Cesta de vime revestida com fita listrada preta e branca e coração decorativo',
        'Baguete artesanal crocante perfumada com alecrim fresco',
        'Queijo especial, mix de castanhas, uvas verdes sem semente e morangos',
        'Garrafa para celebrar e cartão personalizado com sua mensagem',
      ],
    },
    {
      id: 'box-rosa-croissant',
      category: 'cestas',
      categoryLabel: 'Cestas & Boxes',
      title: 'Box Rosé Croissant & Pão Rústico',
      badge: 'Café da Manhã',
      badgeStyle: '',
      portion: 'Individual Generoso',
      img: 'assets/img/box-rosa-croissant.jpg',
      short: 'Box rosado com croissant dourado, mini pão de fermentação natural amarrado com alecrim, rosa de salame, queijos, mel e geleia.',
      tags: ['Croissant Folhado', 'Geleia Las Anas', 'Mel & Frios'],
      includes: [
        'Box rígido rosé forrado com papel estampado delicado',
        'Croissant artesanal amanteigado + mini pão rústico com ramo de alecrim',
        'Rosa de salame, fatias de queijo enroladas, waffle doce',
        'Pote de geleia artesanal Las Anas e vidrinho de mel puro',
      ],
    },
    {
      id: 'cafe-familia-bandeja',
      category: 'cestas',
      categoryLabel: 'Cestas & Boxes',
      title: 'Bandeja Café da Manhã em Família',
      badge: 'Serve Grupo',
      badgeStyle: '',
      portion: 'Serve 3 a 5 pessoas',
      img: 'assets/img/cafe-familia-bandeja.jpg',
      short: 'Bandeja completa listrada para manhãs inesquecíveis: pães de queijo, bolo caseiro, pães recheados, docinhos e frutas frescas.',
      tags: ['Bolo Caseiro', 'Pão de Queijo', 'Para Compartilhar'],
      includes: [
        'Bandeja rígida listrada reutilizável montada com mesa de café completa',
        'Bolo caseiro em anel, pães artesanais, pãezinhos de queijo e croissants',
        'Docinhos gourmet, frutas frescas (morangos e uvas) e suco/bebida',
        'Opção de tag personalizada temática ("Feliz Dia", aniversários e datas)',
      ],
    },
    {
      id: 'bolo-artesanal-flores',
      category: 'bolos',
      categoryLabel: 'Bolos & Afeto',
      title: 'Bolo Caseiro Floral da Cozinha',
      badge: 'Feito no Dia',
      badgeStyle: '',
      portion: 'Médio / Grande',
      img: 'assets/img/bolo-artesanal-flores.jpg',
      short: 'Massa fofinha e perfumada preparada na cozinha própria, coberta com açúcar de confeiteiro e buquê natural de flores frescas.',
      tags: ['Cozinha Própria', 'Flores Frescas', 'Textura Úmida'],
      includes: [
        'Bolo artesanal assado no dia sem conservantes ou pré-misturas',
        'Cobertura delicada polvilhada e topo decorado com flores naturais',
        'Perfeito como centro de mesa de café da manhã ou presente avulso',
      ],
    },
    {
      id: 'bolo-flor-caixa',
      category: 'datas',
      categoryLabel: 'Datas Especiais',
      title: 'Bolo Presente na Caixa + Topo Especial',
      badge: 'Dia das Mães / Datas',
      badgeStyle: 'is-rose',
      portion: 'Individual / Médio',
      img: 'assets/img/bolo-flor-caixa.jpg',
      short: 'Bolo vulcão polvilhado com flores frescas e tag personalizada dentro de caixa presente com estampa exclusiva de borboletas.',
      tags: ['Caixa Presente', 'Tag Personalizada', 'Pronto p/ Presentear'],
      includes: [
        'Bolo artesanal macio com acabamento delicado em açúcar e flores naturais',
        'Acondicionado em caixa rígida especial para presente',
        'Tag temática personalizável (Dia das Mães, Aniversário, Agradecimento)',
      ],
    },
    {
      id: 'cesta-natal-madeira',
      category: 'datas',
      categoryLabel: 'Datas Especiais',
      title: 'Box Madeira Festivo & Natalino',
      badge: 'Edição Sazonal',
      badgeStyle: '',
      portion: 'Presente Corporativo / Família',
      img: 'assets/img/cesta-natal-madeira.jpg',
      short: 'Caixa escultural com tábua de madeira, croissant, biscoitos artesanais amarrados em fita verde, frutas frescas e tag natalina.',
      tags: ['Tábua de Madeira', 'Biscoitos Artesanais', 'Presente Fim de Ano'],
      includes: [
        'Apresentação elegante com mini tábuas de madeira inclusas para reutilizar',
        'Croissant dourado, biscoitos amanteigados amarrados com laço de veludo',
        'Morangos, uvas verdes, queijos selecionados e tag sazonal',
      ],
    },
    {
      id: 'cesta-laco-vermelho',
      category: 'datas',
      categoryLabel: 'Datas Especiais',
      title: 'Box Romântico Laço Cetim Vermelho',
      badge: 'Namorados / Paixão',
      badgeStyle: 'is-rose',
      portion: 'Casal / Romântico',
      img: 'assets/img/cesta-laco-vermelho.jpg',
      short: 'Box com visor transparente envolto em laço largo de cetim vermelho escrito Las Anas, recheado de doces, frios, pães e flores.',
      tags: ['Laço Cetim Vermelho', 'Dia dos Namorados', 'Surpresa Romântica'],
      includes: [
        'Caixa com visor envolta em fita de cetim vermelho exclusiva da marca',
        'Seleção romântica de pães, queijos, frios, frutas vermelhas e doces',
        'Cartão dedicado especialmente para pedidos de namoro, bodas ou surpresas',
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     2. DADOS DOS STORIES (DESTAQUES DO INSTAGRAM)
     ------------------------------------------------------------------------ */
  const STORIES = [
    {
      badge: 'Pic Nic · Praia, Casa ou Jardim',
      title: 'Nós cuidamos de todo o cenário',
      text: 'Você escolhe DATA, LOCAL e OCASIÃO. Levamos mesa baixa, almofadas xadrez vichy rosa, flores, velas e mesa farta pronta para você viver o momento.',
      img: 'assets/img/picnic-pedido-praia.jpg',
      ctaText: 'Simular Meu Pic Nic →',
      ctaHref: '#picnic',
    },
    {
      badge: 'Tábuas na Focaccia',
      title: 'Focaccia viva de fermentação natural',
      text: 'Assamos a focaccia diariamente na nossa cozinha e servimos dentro dela queijos brie, gorgonzola, parma, rosas de salame, pesto artesanal e alecrim.',
      img: 'assets/img/focaccia-tabua-parma.jpg',
      ctaText: 'Explorar Tábuas →',
      ctaHref: '#fermentacao',
    },
    {
      badge: 'Fermentação Natural',
      title: 'Pães e massas feitos do zero',
      text: 'Do levain hidratado em bancada enfarinhada até o perfume de cebola caramelizada e azeite na forma — sabor verdadeiro em cada mordida.',
      img: 'assets/img/fermentacao-massas.jpg',
      ctaText: 'Ver Processo Artesanal →',
      ctaHref: '#fermentacao',
    },
    {
      badge: 'Pronta Entrega Itajaí',
      title: 'Opções lindas para hoje mesmo',
      text: 'Boxes com laço de linho verde-oliva, cestas com espumante e café da manhã com personalização rápida e entregas em Itajaí e região.',
      img: 'assets/img/box-laco-oliva.jpg',
      ctaText: 'Personalizar Agora →',
      ctaHref: '#montador',
    },
    {
      badge: 'Datas Especiais & Mães',
      title: 'Presentes que marcam gerações',
      text: 'Campanhas icônicas como o Jornal Personalizado, caixas borboletas com flores naturais e presentes natalinos com tábuas em madeira.',
      img: 'assets/img/editorial-jornal-maes.jpg',
      ctaText: 'Ver Campanhas →',
      ctaHref: '#editorial',
    },
    {
      badge: 'Feedbacks & Afeto',
      title: 'Experiências que permanecem',
      text: 'Famílias reunidas, manhãs sem pressa e elogios que confirmam nosso propósito: transformar café da manhã e frios em memória afetiva.',
      img: 'assets/img/cafe-familia-bandeja.jpg',
      ctaText: 'Ler Depoimentos →',
      ctaHref: '#depoimentos',
    },
  ];

  /* ------------------------------------------------------------------------
     3. SLIDES DO HERO & TÁBUAS FOCACCIA & GALERIA
     ------------------------------------------------------------------------ */
  const HERO_SLIDES = [
    {
      img: 'assets/img/picnic-pedido-praia.jpg',
      tag: 'Cenário Pic Nic · Praia',
      title: 'Pedido ao Pôr do Sol',
      sub: 'Mesa baixa, flores naturais, velas, almofadas vichy e mesa posta',
      productId: 'picnic-pedido',
    },
    {
      img: 'assets/img/focaccia-tabua-parma.jpg',
      tag: 'Fermentação Natural',
      title: 'Tábua na Focaccia Parma',
      sub: 'Gorgonzola, parma, pesto artesanal, tomate confit e alecrim',
      productId: 'focaccia-parma',
    },
    {
      img: 'assets/img/box-laco-oliva.jpg',
      tag: 'Pronta Entrega · Itajaí',
      title: 'Box Laço Verde-Oliva',
      sub: 'Laço em linho, cartão manuscrito, rosca doce, frios e berries',
      productId: 'box-laco-oliva',
    },
  ];

  const FOCACCIA_BOARDS = {
    parma: {
      id: 'focaccia-parma',
      img: 'assets/img/focaccia-tabua-parma.jpg',
      title: 'Focaccia Parma, Brie & Gorgonzola',
      desc: 'Base escultural de focaccia de fermentação natural servindo queijos intensos e cremosos em perfeita harmonia com frios nobres e pesto fresco.',
      notes: [
        { name: 'Massa Fermentação Natural', note: 'Fermentação longa que garante borda crocante no azeite e miolo macio para absorver molhos e queijos.' },
        { name: 'Presunto de Parma & Salame', note: 'Fatiados finamente para formar rosas delicadas, equilibrando salinidade suave e textura aveludada.' },
        { name: 'Gorgonzola & Brie Cremoso', note: 'Contraste elegante entre o azul picante do gorgonzola e a cremosidade amanteigada coberta com nozes.' },
        { name: 'Pesto & Tomate Confit', note: 'Manjericão fresco batido no azeite extravirgem ao lado de tomates confitados e ramos de alecrim.' },
      ],
    },
    brie: {
      id: 'focaccia-brie',
      img: 'assets/img/focaccia-tabua-brie.jpg',
      title: 'Focaccia Brie Assado & Azeitonas',
      desc: 'Queijo brie inteiro derretido na própria cavidade da focaccia, ladeado por rosas de salame, azeitonas verdes e o frescor doce dos morangos.',
      notes: [
        { name: 'Brie Inteiro na Cavidade', note: 'Assado junto ao pão para ficar quente, cremoso e pronto para mergulhar cada pedaço de focaccia.' },
        { name: 'Rosas de Salame Italiano', note: 'Montagem artesanal flor por flor, unindo aroma defumado ao frescor da tábua.' },
        { name: 'Azeitonas Verdes & Alecrim', note: 'Acidez mediterrânea e perfume herbal que limpam o paladar entre cada mordida.' },
        { name: 'Morangos Frescos Selecionados', note: 'Doçura vibrante e contraste visual para equilibrar a untuosidade do queijo brie derretido.' },
      ],
    },
  };

  const GALLERY_CATEGORIES = [
    { id: 'all', label: 'Todas (20)' },
    { id: 'cestas', label: 'Cestas & Boxes' },
    { id: 'tabuas', label: 'Tábuas & Focaccia' },
    { id: 'picnic', label: 'Pic Nic' },
    { id: 'bolos', label: 'Bolos & Café' },
  ];

  const GALLERY_ITEMS = [
    { src: 'assets/img/picnic-pedido-praia.jpg', cat: 'picnic', title: 'Pic Nic Pôr do Sol & Pedido', sub: 'Rosas, velas e almofadas vichy na praia' },
    { src: 'assets/img/focaccia-tabua-parma.jpg', cat: 'tabuas', title: 'Tábua na Focaccia Parma', sub: 'Gorgonzola, parma, pesto e tomate seco' },
    { src: 'assets/img/box-laco-oliva.jpg', cat: 'cestas', title: 'Box Laço Verde-Oliva', sub: 'Linho verde-oliva, cartão Las Anas e berries' },
    { src: 'assets/img/picnic-beira-mar.jpg', cat: 'picnic', title: 'Pic Nic à Beira-Mar', sub: 'Cenário completo com mesa baixa na areia' },
    { src: 'assets/img/focaccia-tabua-brie.jpg', cat: 'tabuas', title: 'Tábua na Focaccia Brie', sub: 'Brie inteiro assado, azeitonas e morangos' },
    { src: 'assets/img/cafe-familia-bandeja.jpg', cat: 'cestas', title: 'Bandeja Café em Família', sub: 'Mesa completa para momentos em casa' },
    { src: 'assets/img/mesa-cafe-manha.jpg', cat: 'bolos', title: 'Mesa de Café da Manhã', sub: 'Croissants, geleias caseiras e frutas frescas' },
    { src: 'assets/img/box-rosa-croissant.jpg', cat: 'cestas', title: 'Box Rosé Croissant', sub: 'Croissant folhado, pão rústico e geleia artesanal' },
    { src: 'assets/img/focaccia-preparo-chef.jpg', cat: 'tabuas', title: 'Finalização da Focaccia', sub: 'Cebola caramelizada e alecrim fresco na forma' },
    { src: 'assets/img/fermentacao-massas.jpg', cat: 'tabuas', title: 'Fermentação Natural Própria', sub: 'Massas descansadas artesanalmente na bancada' },
    { src: 'assets/img/picnic-jardim.jpg', cat: 'picnic', title: 'Pic Nic no Jardim & Casa', sub: 'Produção completa no quintal ou jardim' },
    { src: 'assets/img/cesta-baguete-uvas.jpg', cat: 'cestas', title: 'Cesta Baguete & Espumante', sub: 'Laço clássico listrado, uvas, morangos e queijos' },
    { src: 'assets/img/bolo-artesanal-flores.jpg', cat: 'bolos', title: 'Bolo Floral da Cozinha', sub: 'Massa fofinha polvilhada com buquê natural' },
    { src: 'assets/img/bolo-flor-caixa.jpg', cat: 'bolos', title: 'Bolo Presente na Caixa', sub: 'Caixa exclusiva com topo e flores frescas' },
    { src: 'assets/img/cesta-natal-madeira.jpg', cat: 'cestas', title: 'Box Madeira Festivo', sub: 'Tábua de madeira, biscoitos amanteigados e frutas' },
    { src: 'assets/img/cesta-laco-vermelho.jpg', cat: 'cestas', title: 'Box Laço Cetim Vermelho', sub: 'Embalagem romântica assinada Las Anas' },
    { src: 'assets/img/mini-bolo-morango.jpg', cat: 'bolos', title: 'Mini Bolo & Leite Cremoso', sub: 'Porção individual com morango fresco' },
    { src: 'assets/img/cafe-cremoso-xicara.jpg', cat: 'bolos', title: 'Café Cremoso da Manhã', sub: 'Acompanhamento quente das nossas manhãs' },
    { src: 'assets/img/caixa-com-amor.jpg', cat: 'cestas', title: 'Caixa Exclusiva Com Amor', sub: 'Embalagem temática em papel floral e dourado' },
    { src: 'assets/img/mesa-evento-salgados.jpg', cat: 'tabuas', title: 'Mesa Posta para Eventos', sub: 'Porções servidas com arranjos florais' },
  ];

  /* ------------------------------------------------------------------------
     4. ESTADO GLOBAL & UTILITÁRIOS
     ------------------------------------------------------------------------ */
  const state = {
    bag: [],
    activeMenuCat: 'todos',
    activeGalleryCat: 'all',
    activeBoard: 'parma',
    activeStoryIdx: 0,
    activeLightboxIdx: 0,
    filteredGallery: [...GALLERY_ITEMS],
    picnic: {
      local: 'Praia (Beira-Mar)',
      ocasiao: 'Pedido de Casamento / Namoro',
      pessoas: '2 pessoas (Casal)',
      periodo: 'Pôr do Sol (Golden Hour)',
      extras: ['Almofadões & Toalha Vichy Rosa', 'Tábua na Focaccia Artesanal'],
    },
    builder: {
      base: 'Box Kraft com Janela & Laço',
      occasion: 'Aniversário',
      ribbon: 'Linho Verde-Oliva',
      img: 'assets/img/box-laco-oliva.jpg',
      extras: ['Flores Naturais Frescas', 'Pão de Fermentação Natural'],
      to: 'Você, com todo amor',
      msg: 'Que cada detalhe desta cesta traga sorrisos, café quente e memórias que permanecem para sempre.',
      from: 'Com carinho, sua família',
    },
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback abaixo
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  /* ------------------------------------------------------------------------
     5. PRELOADER, PROGRESS BAR, MENU MOBILE & REVEAL
     ------------------------------------------------------------------------ */
  function initShell() {
    const pre = $('#preloader');
    const hidePre = () => pre && pre.classList.add('hidden');
    if (document.readyState === 'complete') {
      setTimeout(hidePre, 260);
    } else {
      window.addEventListener('load', () => setTimeout(hidePre, 280));
      setTimeout(hidePre, 1400);
    }

    const nav = $('#nav');
    const prog = $('#scrollProgress');
    const onScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (prog && docH > 0) {
        prog.style.width = `${Math.min(100, (top / docH) * 100)}%`;
      }
      if (nav) {
        nav.classList.toggle('scrolled', top > 24);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const burger = $('#burger');
    const mobileMenu = $('#mobileMenu');
    if (burger && mobileMenu) {
      burger.addEventListener('click', () => {
        const open = mobileMenu.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(open));
        mobileMenu.setAttribute('aria-hidden', String(!open));
      });
      $$('a', mobileMenu).forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
          mobileMenu.setAttribute('aria-hidden', 'true');
        });
      });
    }

    // Scroll reveal + animated counters
    const reveals = $$('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('visible'));
    }
  }

  /* ------------------------------------------------------------------------
     6. HERO SLIDES
     ------------------------------------------------------------------------ */
  function initHeroSlides() {
    const imgEl = $('#heroArchImg');
    const tagEl = $('#heroArchTag');
    const titleEl = $('#heroArchTitle');
    const subEl = $('#heroArchSub');
    const addBtn = $('#heroArchAddBtn');
    const tabs = $$('[data-hero-slide]');
    let current = 0;

    const applySlide = (idx) => {
      current = idx;
      const s = HERO_SLIDES[idx];
      if (!s) return;
      if (imgEl) {
        imgEl.style.opacity = '0.35';
        setTimeout(() => {
          imgEl.src = s.img;
          imgEl.alt = s.title;
          imgEl.style.opacity = '1';
        }, 120);
      }
      if (tagEl) tagEl.textContent = s.tag;
      if (titleEl) titleEl.textContent = s.title;
      if (subEl) subEl.textContent = s.sub;
      tabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
    };

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        applySlide(Number(btn.dataset.heroSlide));
      });
    });

    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const s = HERO_SLIDES[current];
        const prod = PRODUCTS.find((p) => p.id === s.productId);
        if (prod) {
          openQuickView(prod);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. CARDÁPIO FILTRÁVEL + QUICK-VIEW
     ------------------------------------------------------------------------ */
  function renderMenuFilters() {
    const bar = $('#menuFilters');
    if (!bar) return;
    bar.innerHTML = CATEGORIES.map((cat) => {
      const count = cat.id === 'todos' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat.id).length;
      const active = state.activeMenuCat === cat.id ? 'active' : '';
      return `
        <button type="button" class="filter-tab ${active}" data-cat="${cat.id}" role="tab" aria-selected="${state.activeMenuCat === cat.id}">
          <span>${cat.label}</span>
          <span class="tab-count">${count}</span>
        </button>
      `;
    }).join('');

    $$('.filter-tab', bar).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeMenuCat = btn.dataset.cat;
        renderMenuFilters();
        renderMenuGrid();
      });
    });
  }

  function renderMenuGrid() {
    const grid = $('#menuGrid');
    if (!grid) return;
    const list = state.activeMenuCat === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === state.activeMenuCat);

    grid.innerHTML = list.map((p) => `
      <article class="product-card">
        <div class="pc-media" data-qv-id="${p.id}">
          <img src="${p.img}" alt="${p.title}">
          <span class="pc-badge ${p.badgeStyle}">${p.badge}</span>
        </div>
        <div class="pc-body">
          <div class="pc-meta">
            <span>${p.categoryLabel}</span>
            <span class="pc-portion">${p.portion}</span>
          </div>
          <h3>${p.title}</h3>
          <p class="pc-desc">${p.short}</p>
          <div class="pc-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="pc-actions">
            <button type="button" class="btn btn-outline-warm btn-sm" data-qv-id="${p.id}">Detalhes</button>
            <button type="button" class="btn btn-terracotta btn-sm" data-add-id="${p.id}">+ Selecionar</button>
          </div>
        </div>
      </article>
    `).join('');

    $$('[data-qv-id]', grid).forEach((el) => {
      el.addEventListener('click', () => {
        const prod = PRODUCTS.find((item) => item.id === el.dataset.qvId);
        if (prod) openQuickView(prod);
      });
    });

    $$('[data-add-id]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = PRODUCTS.find((item) => item.id === btn.dataset.addId);
        if (prod) {
          addToBag({
            uid: `prod:${prod.id}`,
            title: prod.title,
            img: prod.img,
            detail: `${prod.categoryLabel} · ${prod.portion}`,
          });
        }
      });
    });
  }

  function openQuickView(prod) {
    const modal = $('#qvModal');
    if (!modal) return;
    $('#qvImg').src = prod.img;
    $('#qvImg').alt = prod.title;
    $('#qvCat').textContent = `${prod.categoryLabel} · ${prod.portion}`;
    $('#qvTitle').textContent = prod.title;
    $('#qvTags').innerHTML = prod.tags.map((t) => `<span>${t}</span>`).join('');
    $('#qvDesc').textContent = prod.short;
    $('#qvIncludes').innerHTML = prod.includes.map((inc) => `<li>${inc}</li>`).join('');

    const addBtn = $('#qvAddBtn');
    addBtn.onclick = () => {
      addToBag({
        uid: `prod:${prod.id}`,
        title: prod.title,
        img: prod.img,
        detail: `${prod.categoryLabel} · ${prod.portion}`,
      });
      closeModal('qvModal');
    };
    openModal('qvModal');
  }

  /* ------------------------------------------------------------------------
     8. EXPERIÊNCIA PIC NIC + SIMULADOR
     ------------------------------------------------------------------------ */
  function initPicNic() {
    const thumbs = $$('.pn-thumb');
    const previewImg = $('#pnPreviewImg');
    const previewCap = $('#pnPhotoCaption');

    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        thumbs.forEach((t) => t.classList.remove('active'));
        btn.classList.add('active');
        if (previewImg) previewImg.src = btn.dataset.pnPhoto;
        if (previewCap) previewCap.textContent = btn.dataset.pnCap;
      });
    });

    const syncSummary = () => {
      const sumEl = $('#pnPreviewSummary');
      if (!sumEl) return;
      const extrasTxt = state.picnic.extras.length ? state.picnic.extras.join(', ') : 'Cenário básico';
      sumEl.innerHTML = `
        <strong>Cenário pré-configurado:</strong><br>
        ${state.picnic.ocasiao} · <strong>${state.picnic.local}</strong> · ${state.picnic.pessoas} · ${state.picnic.periodo}<br>
        <small>Detalhes desejados: ${extrasTxt}</small>
      `;
    };

    const bindSingleChips = (containerSel, key) => {
      const root = $(containerSel);
      if (!root) return;
      $$('.chip', root).forEach((chip) => {
        chip.addEventListener('click', () => {
          $$('.chip', root).forEach((c) => c.classList.remove('active'));
          chip.classList.add('active');
          state.picnic[key] = chip.dataset.val;
          // Troca foto correspondente ao local se pertinente
          if (key === 'local') {
            if (chip.dataset.val.includes('Casa') && thumbs[2]) thumbs[2].click();
            else if (chip.dataset.val.includes('Praia') && thumbs[0]) thumbs[0].click();
          }
          if (key === 'ocasiao' && chip.dataset.val.includes('Casamento') && thumbs[1]) {
            thumbs[1].click();
          }
          syncSummary();
        });
      });
    };

    bindSingleChips('#pnLocalChips', 'local');
    bindSingleChips('#pnOcasiaoChips', 'ocasiao');

    const extrasRoot = $('#pnExtrasChips');
    if (extrasRoot) {
      $$('.chip', extrasRoot).forEach((chip) => {
        chip.addEventListener('click', () => {
          chip.classList.toggle('active');
          state.picnic.extras = $$('.chip.active', extrasRoot).map((c) => c.dataset.val);
          syncSummary();
        });
      });
    }

    const selPessoas = $('#pnPessoas');
    const selPeriodo = $('#pnPeriodo');
    if (selPessoas) {
      selPessoas.addEventListener('change', () => {
        state.picnic.pessoas = selPessoas.value;
        syncSummary();
      });
    }
    if (selPeriodo) {
      selPeriodo.addEventListener('change', () => {
        state.picnic.periodo = selPeriodo.value;
        syncSummary();
      });
    }

    const addBtn = $('#pnAddBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const imgSrc = state.picnic.ocasiao.includes('Casamento')
          ? 'assets/img/picnic-pedido-praia.jpg'
          : state.picnic.local.includes('Casa')
            ? 'assets/img/picnic-jardim.jpg'
            : 'assets/img/picnic-beira-mar.jpg';

        const detail = `${state.picnic.ocasiao} | ${state.picnic.local} | ${state.picnic.pessoas} | ${state.picnic.periodo}` +
          (state.picnic.extras.length ? ` | Desejos: ${state.picnic.extras.join(', ')}` : '');

        addToBag({
          uid: `picnic:${Date.now()}`,
          title: 'Cenário Pic Nic Completo Las Anas',
          img: imgSrc,
          detail,
        });
      });
    }

    syncSummary();
  }

  /* ------------------------------------------------------------------------
     9. EXPLORADOR INTERATIVO DE TÁBUAS NA FOCACCIA
     ------------------------------------------------------------------------ */
  function initFocacciaExplorer() {
    const tabs = $$('[data-board]');
    const imgEl = $('#boardImg');
    const titleEl = $('#boardTitle');
    const descEl = $('#boardDesc');
    const pillsEl = $('#boardPills');
    const noteEl = $('#boardNote');
    const addBtn = $('#boardAddBtn');

    const renderBoard = (key) => {
      state.activeBoard = key;
      const b = FOCACCIA_BOARDS[key];
      if (!b) return;
      if (imgEl) {
        imgEl.src = b.img;
        imgEl.alt = b.title;
      }
      if (titleEl) titleEl.textContent = b.title;
      if (descEl) descEl.textContent = b.desc;

      tabs.forEach((t) => {
        const active = t.dataset.board === key;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (pillsEl && noteEl) {
        pillsEl.innerHTML = b.notes.map((n, idx) => `
          <button type="button" class="tasting-pill ${idx === 0 ? 'active' : ''}" data-note-idx="${idx}">
            ${n.name}
          </button>
        `).join('');
        noteEl.textContent = b.notes[0].note;

        $$('.tasting-pill', pillsEl).forEach((p) => {
          p.addEventListener('click', () => {
            $$('.tasting-pill', pillsEl).forEach((x) => x.classList.remove('active'));
            p.classList.add('active');
            noteEl.textContent = b.notes[Number(p.dataset.noteIdx)].note;
          });
        });
      }
    };

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => renderBoard(btn.dataset.board));
    });

    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const b = FOCACCIA_BOARDS[state.activeBoard];
        const prod = PRODUCTS.find((p) => p.id === b.id);
        addToBag({
          uid: `prod:${b.id}`,
          title: b.title,
          img: b.img,
          detail: prod ? `${prod.categoryLabel} · ${prod.portion}` : 'Fermentação Natural',
        });
      });
    }

    renderBoard('parma');
  }

  /* ------------------------------------------------------------------------
     10. MONTADOR DE PRESENTE + CARTÃO AO VIVO
     ------------------------------------------------------------------------ */
  function initGiftBuilder() {
    const previewImg = $('#builderPreviewImg');
    const ribbonBadge = $('#builderRibbonBadge');
    const liveTo = $('#liveCardTo');
    const liveMsg = $('#liveCardMsg');
    const liveFrom = $('#liveCardFrom');
    const chipsBox = $('#builderSummaryChips');

    const inputTo = $('#cardTo');
    const inputMsg = $('#cardMsg');
    const inputFrom = $('#cardFrom');

    const syncPreview = () => {
      if (previewImg) previewImg.src = state.builder.img;
      if (ribbonBadge) ribbonBadge.textContent = state.builder.ribbon;
      if (liveTo) liveTo.textContent = state.builder.to || 'Pessoa especial';
      if (liveMsg) liveMsg.textContent = state.builder.msg || 'Escreva sua mensagem ao lado...';
      if (liveFrom) liveFrom.textContent = state.builder.from || 'Com amor';

      if (chipsBox) {
        const list = [
          state.builder.base,
          state.builder.occasion,
          `Laço: ${state.builder.ribbon}`,
          ...state.builder.extras,
        ];
        chipsBox.innerHTML = list.map((item) => `<span>${item}</span>`).join('');
      }
    };

    $$('.base-card', $('#builderBases')).forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.base-card', $('#builderBases')).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.builder.base = btn.dataset.base;
        state.builder.img = btn.dataset.img;
        syncPreview();
      });
    });

    $$('.chip', $('#builderOccasions')).forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.chip', $('#builderOccasions')).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.builder.occasion = btn.dataset.val;
        syncPreview();
      });
    });

    $$('.swatch', $('#builderRibbons')).forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.swatch', $('#builderRibbons')).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.builder.ribbon = btn.dataset.ribbon;
        state.builder.img = btn.dataset.img;
        syncPreview();
      });
    });

    $$('.chip', $('#builderExtras')).forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        state.builder.extras = $$('.chip.active', $('#builderExtras')).map((c) => c.dataset.val);
        syncPreview();
      });
    });

    if (inputTo) {
      inputTo.addEventListener('input', () => {
        state.builder.to = inputTo.value;
        syncPreview();
      });
    }
    if (inputMsg) {
      inputMsg.addEventListener('input', () => {
        state.builder.msg = inputMsg.value;
        syncPreview();
      });
    }
    if (inputFrom) {
      inputFrom.addEventListener('input', () => {
        state.builder.from = inputFrom.value;
        syncPreview();
      });
    }

    const buildSummaryString = () => {
      const extras = state.builder.extras.length ? state.builder.extras.join(', ') : 'Composição padrão';
      return `Presente Personalizado Las Anas\n` +
        `• Base: ${state.builder.base}\n` +
        `• Ocasião: ${state.builder.occasion}\n` +
        `• Laço: ${state.builder.ribbon}\n` +
        `• Extras: ${extras}\n` +
        `• Cartão -> Para: "${state.builder.to}" | Mensagem: "${state.builder.msg}" | De: "${state.builder.from}"`;
    };

    const addBtn = $('#builderAddBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const extras = state.builder.extras.length ? state.builder.extras.join(', ') : 'Clássico';
        addToBag({
          uid: `custom:${Date.now()}`,
          title: `${state.builder.base} (${state.builder.occasion})`,
          img: state.builder.img,
          detail: `Laço: ${state.builder.ribbon} | Toques: ${extras} | Cartão p/ ${state.builder.to || 'Presenteado'} ("${state.builder.msg.slice(0, 72)}")`,
        });
      });
    }

    const copyBtn = $('#builderCopyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const ok = await copyText(buildSummaryString());
        showToast(ok ? 'Resumo personalizado copiado!' : 'Copie pelo campo da Minha Seleção.');
      });
    }

    syncPreview();
  }

  /* ------------------------------------------------------------------------
     11. GALERIA REAL FILTRÁVEL + LIGHTBOX + EDITORIAL
     ------------------------------------------------------------------------ */
  function renderGallery() {
    const filterBar = $('#galleryFilters');
    const grid = $('#galleryGrid');
    if (!filterBar || !grid) return;

    filterBar.innerHTML = GALLERY_CATEGORIES.map((c) => `
      <button type="button" class="filter-tab ${state.activeGalleryCat === c.id ? 'active' : ''}" data-gcat="${c.id}">
        ${c.label}
      </button>
    `).join('');

    $$('.filter-tab', filterBar).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeGalleryCat = btn.dataset.gcat;
        renderGallery();
      });
    });

    state.filteredGallery = state.activeGalleryCat === 'all'
      ? [...GALLERY_ITEMS]
      : GALLERY_ITEMS.filter((item) => item.cat === state.activeGalleryCat);

    grid.innerHTML = state.filteredGallery.map((item, idx) => `
      <button type="button" class="gal-item" data-gal-idx="${idx}" aria-label="Ampliar ${item.title}">
        <img src="${item.src}" alt="${item.title} — ${item.sub}">
        <div class="gal-cap">
          <strong>${item.title}</strong>
          <span>${item.sub}</span>
        </div>
      </button>
    `).join('');

    $$('.gal-item', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.dataset.galIdx));
      });
    });
  }

  function openLightbox(idx) {
    const list = state.filteredGallery;
    if (!list.length) return;
    state.activeLightboxIdx = (idx + list.length) % list.length;
    const item = list[state.activeLightboxIdx];
    $('#lbImg').src = item.src;
    $('#lbImg').alt = item.title;
    $('#lbTitle').textContent = item.title;
    $('#lbSub').textContent = item.sub;
    openModal('lightboxModal');
  }

  function initEditorialAndLightbox() {
    // Cards da seção Lookbook Editorial também abrem o lightbox
    $$('[data-lb-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filteredGallery = [
          {
            src: btn.dataset.lbSrc,
            title: btn.dataset.lbTitle,
            sub: btn.dataset.lbSub,
          },
          ...GALLERY_ITEMS,
        ];
        openLightbox(0);
      });
    });

    const prev = $('#lbPrev');
    const next = $('#lbNext');
    if (prev) prev.addEventListener('click', () => openLightbox(state.activeLightboxIdx - 1));
    if (next) next.addEventListener('click', () => openLightbox(state.activeLightboxIdx + 1));

    const prontaBtn = $('#prontaQuickAdd');
    if (prontaBtn) {
      prontaBtn.addEventListener('click', () => {
        addToBag({
          uid: `pronta:${Date.now()}`,
          title: 'Solicitação de Pronta Entrega para Hoje',
          img: 'assets/img/box-laco-oliva.jpg',
          detail: 'Opção pronta entrega personalizada no mesmo dia (Itajaí e região)',
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     12. STORIES MODAL + FAQ + MODAIS GENÉRICOS
     ------------------------------------------------------------------------ */
  function initStories() {
    const pills = $$('[data-story]');
    const bars = $('#storyBars');
    const imgEl = $('#storyImg');
    const badgeEl = $('#storyBadge');
    const titleEl = $('#storyTitle');
    const textEl = $('#storyText');
    const ctaEl = $('#storyActionBtn');

    const renderStory = (idx) => {
      state.activeStoryIdx = (idx + STORIES.length) % STORIES.length;
      const st = STORIES[state.activeStoryIdx];
      if (bars) {
        bars.innerHTML = STORIES.map((_, i) => `<span class="${i <= state.activeStoryIdx ? 'active' : ''}"></span>`).join('');
      }
      if (imgEl) {
        imgEl.src = st.img;
        imgEl.alt = st.title;
      }
      if (badgeEl) badgeEl.textContent = st.badge;
      if (titleEl) titleEl.textContent = st.title;
      if (textEl) textEl.textContent = st.text;
      if (ctaEl) {
        ctaEl.textContent = st.ctaText;
        ctaEl.setAttribute('href', st.ctaHref);
      }
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        renderStory(Number(pill.dataset.story));
        openModal('storyModal');
      });
    });

    $('#storyPrev')?.addEventListener('click', () => renderStory(state.activeStoryIdx - 1));
    $('#storyNext')?.addEventListener('click', () => renderStory(state.activeStoryIdx + 1));
    ctaEl?.addEventListener('click', () => closeModal('storyModal'));
  }

  function initFaq() {
    $$('.faq-item').forEach((item) => {
      const btn = $('.faq-q', item);
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (!$('.modal.open') && !$('#bagDrawer')?.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  function initModalClosers() {
    $$('[data-close-modal]').forEach((backdrop) => {
      backdrop.addEventListener('click', () => closeModal(backdrop.dataset.closeModal));
    });
    $('#qvClose')?.addEventListener('click', () => closeModal('qvModal'));
    $('#storyClose')?.addEventListener('click', () => closeModal('storyModal'));
    $('#lbClose')?.addEventListener('click', () => closeModal('lightboxModal'));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['qvModal', 'storyModal', 'lightboxModal'].forEach(closeModal);
        closeBag();
      } else if ($('#lightboxModal')?.classList.contains('open')) {
        if (e.key === 'ArrowLeft') openLightbox(state.activeLightboxIdx - 1);
        if (e.key === 'ArrowRight') openLightbox(state.activeLightboxIdx + 1);
      } else if ($('#storyModal')?.classList.contains('open')) {
        if (e.key === 'ArrowLeft') $('#storyPrev')?.click();
        if (e.key === 'ArrowRight') $('#storyNext')?.click();
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. DRAWER MINHA SELEÇÃO (SEM PREÇOS OU TELEFONE INVENTADOS)
     ------------------------------------------------------------------------ */
  function addToBag(item) {
    const existing = state.bag.find((x) => x.uid === item.uid);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({ ...item, qty: 1 });
    }
    renderBag();
    openBag();
    showToast(`"${item.title}" adicionado à sua seleção!`);
  }

  function openBag() {
    $('#bagOverlay')?.classList.add('open');
    $('#bagDrawer')?.classList.add('open');
    $('#bagDrawer')?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBag() {
    $('#bagOverlay')?.classList.remove('open');
    $('#bagDrawer')?.classList.remove('open');
    $('#bagDrawer')?.setAttribute('aria-hidden', 'true');
    if (!$('.modal.open')) {
      document.body.style.overflow = '';
    }
  }

  function buildOrderMessage() {
    const bairro = $('#bagNeighborhood')?.value || 'Itajaí';
    const dataTxt = $('#bagDate')?.value.trim() || 'A combinar';
    const obsTxt = $('#bagNotes')?.value.trim();

    if (!state.bag.length) {
      return `Olá Las Anas! Gostaria de consultar o cardápio e valores disponíveis.\n` +
        `• Entrega / Retirada: ${bairro}\n` +
        `• Data desejada: ${dataTxt}` +
        (obsTxt ? `\n• Observações: ${obsTxt}` : '');
    }

    const lines = state.bag.map((item, i) => `${i + 1}. ${item.qty}x ${item.title}\n   (${item.detail})`);
    return `Olá Las Anas! Montei minha seleção pelo site demonstrativo e gostaria de confirmar disponibilidade e valores:\n\n` +
      lines.join('\n') +
      `\n\n• Local em Itajaí/Região: ${bairro}\n` +
      `• Data / Urgência: ${dataTxt}` +
      (obsTxt ? `\n• Observações: ${obsTxt}` : '') +
      `\n\nObrigado(a)!`;
  }

  function renderBag() {
    const totalCount = state.bag.reduce((sum, it) => sum + it.qty, 0);
    if ($('#bagCount')) $('#bagCount').textContent = String(totalCount);
    if ($('#mobileBagCount')) $('#mobileBagCount').textContent = String(totalCount);

    const listEl = $('#bagItems');
    if (listEl) {
      if (!state.bag.length) {
        listEl.innerHTML = `
          <div class="bag-empty">
            Sua seleção ainda está vazia.<br>
            Escolha uma cesta, tábua na focaccia ou simule um Pic Nic para gerar sua mensagem pronta.
          </div>
        `;
      } else {
        listEl.innerHTML = state.bag.map((it, idx) => `
          <div class="bag-item">
            <img src="${it.img}" alt="${it.title}">
            <div class="bi-info">
              <strong>${it.title}</strong>
              <small>${it.detail}</small>
              <div class="bi-controls">
                <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="-1" aria-label="Diminuir quantidade">−</button>
                <span>${it.qty}</span>
                <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="1" aria-label="Aumentar quantidade">+</button>
                <button type="button" class="remove-btn" data-rem-idx="${idx}">Remover</button>
              </div>
            </div>
          </div>
        `).join('');

        $$('[data-qty-idx]', listEl).forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.qtyIdx);
            const delta = Number(btn.dataset.delta);
            if (!state.bag[idx]) return;
            state.bag[idx].qty += delta;
            if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
            renderBag();
          });
        });

        $$('[data-rem-idx]', listEl).forEach((btn) => {
          btn.addEventListener('click', () => {
            state.bag.splice(Number(btn.dataset.remIdx), 1);
            renderBag();
          });
        });
      }
    }

    const previewEl = $('#bagMessagePreview');
    if (previewEl) {
      previewEl.textContent = buildOrderMessage();
    }
  }

  function initBag() {
    $('#bagTrigger')?.addEventListener('click', openBag);
    $('#mobileDockBag')?.addEventListener('click', openBag);
    $('#bagClose')?.addEventListener('click', closeBag);
    $('#bagOverlay')?.addEventListener('click', closeBag);

    ['#bagNeighborhood', '#bagDate', '#bagNotes'].forEach((sel) => {
      const el = $(sel);
      el?.addEventListener('input', renderBag);
      el?.addEventListener('change', renderBag);
    });

    $('#bagCopyBtn')?.addEventListener('click', async () => {
      const ok = await copyText(buildOrderMessage());
      showToast(ok ? 'Mensagem do pedido copiada!' : 'Selecione o texto acima para copiar.');
    });

    $('#bagSendBioBtn')?.addEventListener('click', async () => {
      await copyText(buildOrderMessage());
      showToast('Pedido copiado! Abrindo cardápio oficial bio.site/lasanas...');
      window.open(OFFICIAL_LINKS.bioSite, '_blank', 'noopener,noreferrer');
    });

    renderBag();
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initShell();
    initHeroSlides();
    renderMenuFilters();
    renderMenuGrid();
    initPicNic();
    initFocacciaExplorer();
    initGiftBuilder();
    renderGallery();
    initEditorialAndLightbox();
    initStories();
    initFaq();
    initModalClosers();
    initBag();
  });
})();
