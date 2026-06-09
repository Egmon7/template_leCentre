const categoryOrder = [
  "entrees",
  "salades",
  "sandwichs",
  "burgers",
  "pizzas",
  "pates",
  "plats",
  "boissons",
  "chicha",
];

const categoryMeta = {
  entrees: { title: "Entrées / Starters", image: "assets/shawarwa.jpg" },
  salades: { title: "Salades", image: "assets/salade.jpg" },
  sandwichs: { title: "Sandwichs", image: "assets/sandwich12.jpg" },
  burgers: { title: "Burgers", image: "assets/burger.jpg" },
  pizzas: { title: "Pizzas", image: "assets/pizza.jpg" },
  pates: { title: "Pâtes", image: "assets/pates1.jpg" },
  plats: { title: "Plats principaux", image: "assets/frittes.jpg" },
  boissons: { title: "Boissons", image: "assets/boisson.jpg" },
  chicha: { title: "Chicha", image: "assets/chicha.jpg" },
};

const menuData = {
  entrees: {
    title: "Entrées / Starters",
    items: [
      { name: "Carpaccio Tropical", desc: "Saumon frais, orange et sauce yuzu.", price: "28 LC" },
      { name: "Tacos viande & kiwi saumon", desc: "Taco croustillant, viande hachée, saumon fumé, kiwi, salade, fromage, guacamole et crème aigre.", price: "24 LC" },
      { name: "Crevettes papillons", desc: "Crevettes frites servies avec tartare et sauce cocktail.", price: "16 LC" },
      { name: "Crevettes dynamite", desc: "Crevettes frites, sauce épicée dynamite, oignon vert et poivrons.", price: "24 LC" },
      { name: "Bouchées de mozzarella exotique", desc: "Mozzarella panée, glaçage asiatique, ananas grillé et persil.", price: "15 LC" },
      { name: "Taquitos poulet", desc: "Tortilla roulée au poulet, fromage, maïs, poivron et sauce cajun.", price: "15 LC" },
      { name: "Ailes de poulet", desc: "Ailes croustillantes servies avec sauce buffalo ou asian BBQ.", price: "16 LC" },
      { name: "Quesadilla poulet", desc: "Tortilla, poulet, fromage, oignon, poivron, jalapeños, crème aigre et guacamole.", price: "16 LC" },
      { name: "Nachos cheese", desc: "Chips, fromage, pico de gallo, jalapeños, guacamole et crème aigre.", price: "20 LC" },
      { name: "Love me tenders", desc: "Bouchées de poulet panées servies avec sauce moutarde miel.", price: "14 LC" },
    ],
  },
  salades: {
    title: "Salades",
    items: [
      { name: "Salade de chèvre", desc: "Laitue, fromage de chèvre, tomates séchées, noix, figues, abricots et balsamique.", price: "25 LC" },
      { name: "Poulet mexicaine", desc: "Laitue, poulet grillé, avocat, maïs, pico de gallo, tortilla chips et citron mayo.", price: "20 LC" },
      { name: "Salade sushi", desc: "Riz sushi, laitue, crabe, mangue, avocat, carottes, concombre, crevettes et sauce dynamite.", price: "18 LC" },
      { name: "Burrata salad", desc: "Roquette, burrata, tomates cerises, ail, basilic et balsamique.", price: "24 LC" },
      { name: "Tartare de saumon", desc: "Saumon fumé, avocat, riz sushi, gingembre, ananas grillé, edamame et wasabi.", price: "24 LC" },
    ],
  },
  sandwichs: {
    title: "Sandwichs",
    items: [
      { name: "Club poulet avocat", desc: "Poulet grillé, avocat, laitue, dijonnaise.", price: "23 LC" },
      { name: "Steak sandwich", desc: "Steak, oignons grillés, tomate, fromage, poivre.", price: "26 LC" },
      { name: "Bord de mer", desc: "Saumon fumé, crabe, avocat, concombre, citron et tartare.", price: "23 LC" },
      { name: "Poulet grillé", desc: "Poulet grillé, mayonnaise ail, laitue, tomate, cornichons.", price: "17 LC" },
      { name: "Fajitas poulet", desc: "Poulet, oignon, poivron, maïs, fromage, guacamole.", price: "17 LC" },
      { name: "Steak Philadelphia", desc: "Steak, oignon, poivron, champignon, fromage, sauce Philly.", price: "18 LC" },
      { name: "Smoke n salmon", desc: "Saumon fumé, cream cheese, laitue, câpres, citron.", price: "25 LC" },
    ],
  },
  burgers: {
    title: "Burgers",
    items: [
      { name: "Centre burger", desc: "Viande, laitue, tomate, jalapeños, fromage, chips, avocat, sauce épicée.", price: "28 LC" },
      { name: "Burger poulet", desc: "Poulet grillé, laitue, tomate, cornichons, sauce spéciale.", price: "16 LC" },
      { name: "Hamburger classique", desc: "Viande, fromage, laitue, tomate, oignon, ketchup.", price: "21 LC" },
      { name: "Truffle burger", desc: "Viande, fromage, champignons, oignons caramélisés, sauce truffe.", price: "22 LC" },
      { name: "Mexican burger", desc: "Viande, cajun, poivrons, laitue, avocat, jalapeños.", price: "23 LC" },
    ],
  },
  pizzas: {
    title: "Pizzas",
    items: [
      { name: "Margherita", desc: "Sauce tomate, mozzarella, origan.", price: "16 LC" },
      { name: "Pepperoni", desc: "Pepperoni de bœuf, fromage.", price: "22 LC" },
      { name: "BBQ poulet", desc: "Poulet, oignons, sauce barbecue, fromage.", price: "22 LC" },
      { name: "Mexicaine", desc: "Poulet, pico de gallo, sauce épicée.", price: "22 LC" },
      { name: "4 fromages", desc: "Mozzarella, parmesan, cheddar, bleu.", price: "21 LC" },
    ],
  },
  pates: {
    title: "Pâtes",
    items: [
      { name: "Crevettes curry doux", desc: "Fettuccine, crevettes, sauce curry crémeuse.", price: "28 LC" },
      { name: "Pesto poulet", desc: "Penne, pesto, poulet, parmesan.", price: "25 LC" },
      { name: "Bolognese", desc: "Spaghetti, sauce viande, parmesan.", price: "19 LC" },
      { name: "Arrabiata", desc: "Penne, sauce tomate épicée.", price: "18 LC" },
      { name: "Ravioli truffe", desc: "Ravioli, sauce truffe, champignons, parmesan.", price: "28 LC" },
    ],
  },
  plats: {
    title: "Plats principaux",
    items: [
      { name: "Poulet grillé citron", desc: "Poulet grillé, légumes sautés, pommes de terre.", price: "22 LC" },
      { name: "Filet de bœuf", desc: "Filet grillé, légumes, purée.", price: "36 LC" },
      { name: "Tomahawk", desc: "Tomahawk grillé, pommes de terre épicées.", price: "59 LC" },
      { name: "Poisson grillé", desc: "Filet de capitaine, légumes, sauce basilic.", price: "35 LC" },
      { name: "Crevettes grillées", desc: "Crevettes à l'ail et citron.", price: "28 LC" },
      { name: "Rib-eye", desc: "Rib-eye grillé, légumes, pommes de terre épicées.", price: "35 LC" },
      { name: "Butter chicken", desc: "Poulet, riz, sauce beurre épicée.", price: "20 LC" },
      { name: "Beef butter skillet", desc: "Bœuf sauce café de Paris, frites, salade.", price: "28 LC" },
    ],
  },
  boissons: {
    title: "Boissons",
    groups: [
      {
        title: "Boissons",
        items: [
          { name: "Petite bouteille d'eau", price: "3 LC" },
          { name: "Grande bouteille d'eau", price: "6 LC" },
          { name: "Bouteille d'eau Sohat", price: "10 LC" },
          { name: "Eau pétillante Eden", price: "4 LC" },
          { name: "Eau pétillante Perrier", price: "6 LC" },
          { name: "Tonic", price: "5 LC" },
        ],
      },
      {
        title: "Café glacé",
        items: [
          { name: "Mocha frappé", price: "9 LC" },
          { name: "Frappé au caramel", price: "9 LC" },
          { name: "Coco café", price: "9 LC" },
        ],
      },
      {
        title: "Boissons spéciales",
        items: [
          { name: "Gingembre et pomme", price: "12 LC" },
          { name: "Red Bull", price: "7 LC" },
          { name: "Litchi et fraises", price: "13 LC" },
          { name: "Milkshake Oreo", price: "13 LC" },
          { name: "Tropical Twist", price: "15 LC" },
          { name: "Yuzu & passion", price: "13 LC" },
          { name: "Booster d'énergie", price: "16 LC" },
          { name: "Mangue passion", price: "13 LC" },
          { name: "Smoothie fraise mangue", price: "13 LC" },
          { name: "Aruba", price: "12 LC" },
          { name: "Mojito à l'ananas", price: "12 LC" },
        ],
      },
      {
        title: "Boissons chaudes",
        items: [
          { name: "Expresso", price: "4 LC" },
          { name: "Expresso doppio", price: "5 LC" },
          { name: "Cappuccino", price: "7 LC" },
          { name: "Café latte", price: "7 LC" },
          { name: "Café mocha", price: "7 LC" },
          { name: "Thé & infusions", price: "5 LC" },
          { name: "Chocolat chaud", price: "7 LC" },
          { name: "Café blanc", price: "4 LC" },
        ],
      },
      {
        title: "Jus frais",
        items: [
          { name: "Jus d'orange", price: "7 LC" },
          { name: "Jus de carotte", price: "7 LC" },
          { name: "Limonade", price: "9 LC" },
          { name: "Limonade à la menthe", price: "10 LC" },
          { name: "Limonade à la pastèque", price: "10 LC" },
          { name: "Mojito à la fraise", price: "12 LC" },
        ],
      },
    ],
  },
  chicha: {
    title: "Chicha",
    items: [
      { name: "Double pomme", price: "16 LC" },
      { name: "Pastèque et menthe", price: "16 LC" },
      { name: "Citron et menthe", price: "16 LC" },
      { name: "Bubble gum", price: "16 LC" },
      { name: "Raisin", price: "16 LC" },
      { name: "Hawaii", price: "16 LC" },
      { name: "Love", price: "16 LC" },
      { name: "Spéciale", price: "22 LC" },
      { name: "Menthe", price: "16 LC" },
      { name: "Tuyau en plastique", price: "5 LC" },
    ],
  },
};

function parsePrice(priceStr) {
  const match = String(priceStr).match(/(\d+(?:[.,]\d+)?)/);
  return match ? parseFloat(match[1].replace(",", ".")) : 0;
}

function getCartTotal(items) {
  return items.reduce((sum, item) => sum + parsePrice(item.price) * item.qty, 0);
}

function buildDeliveryMessage(items, customer = {}) {
  const lines = items.map((item) => `- ${item.qty}x ${item.name} (${item.price})`);
  const total = getCartTotal(items);
  const message = [
    "Bonjour Le Centre, je souhaite commander en livraison :",
    "",
    `Nom : ${customer.name || ""}`,
    `Adresse : ${customer.address || ""}`,
    "",
    "Commande :",
    ...lines,
    "",
    `Total estimé : ~${total} LC`,
    "",
    "Merci !",
  ];

  return encodeURIComponent(message.join("\n"));
}

function getDeliveryUrl(items, customer = {}) {
  const phone = typeof SITE !== "undefined" ? SITE.deliveryPhone : "243900706706";
  return `https://wa.me/${phone}?text=${buildDeliveryMessage(items, customer)}`;
}
