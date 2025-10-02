import { CATEGORIES } from './constants';

// Producteurs mockés
export const producers = [
  { id: 1, name: "Ferme des Oliviers", location: "Provence", description: "Producteur d'huiles d'olive et produits méditerranéens", image: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?q=80&w=200" },
  { id: 2, name: "Domaine Viticole Beausoleil", location: "Bordeaux", description: "Vins et spiritueux de qualité supérieure", image: "https://images.unsplash.com/photo-1559519529-0936e4058364?q=80&w=200" },
  { id: 3, name: "Les Jardins de Marie", location: "Normandie", description: "Fruits et légumes cultivés en permaculture", image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=200" },
  { id: 4, name: "Ferme Laitière des Alpes", location: "Savoie", description: "Fromages et produits laitiers de montagne", image: "https://images.unsplash.com/photo-1528750997573-3c2a879d909e?q=80&w=200" },
  { id: 5, name: "Boulangerie Traditionnelle", location: "Bretagne", description: "Pains et viennoiseries artisanales", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=200" },
  { id: 6, name: "Artisanat du Jura", location: "Jura", description: "Objets artisanaux en bois et textile", image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=200" },
  { id: 7, name: "Confiserie du Sud", location: "Marseille", description: "Confiseries et chocolats artisanaux", image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?q=80&w=200" },
  { id: 8, name: "Boucherie Fermière", location: "Auvergne", description: "Viandes et charcuteries de qualité", image: "https://images.unsplash.com/photo-1547637589-f54c34f5d7a4?q=80&w=200" },
];

// Produits mockés (50 produits)
export const products = [
  // Producteur 1 - Ferme des Oliviers (Catégorie: Fruits, Légumes, Huiles)
  { id: 1, name: "Huile d'olive extra vierge", description: "Huile d'olive pressée à froid de première qualité", price: 12.99, categoryId: 6, producerId: 1, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=200", stock: 25 },
  { id: 2, name: "Olives vertes marinées", description: "Olives vertes marinées aux herbes de Provence", price: 4.50, categoryId: 1, producerId: 1, image: "https://images.unsplash.com/photo-1626957341926-98752fc2ba66?q=80&w=200", stock: 40 },
  { id: 3, name: "Tapenade d'olives noires", description: "Tapenade artisanale à base d'olives noires", price: 5.99, categoryId: 6, producerId: 1, image: "https://images.unsplash.com/photo-1605824169642-e52f403b4488?q=80&w=200", stock: 15 },
  { id: 4, name: "Tomates séchées", description: "Tomates séchées au soleil et conservées dans l'huile d'olive", price: 6.50, categoryId: 2, producerId: 1, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=200", stock: 20 },
  { id: 5, name: "Savon à l'huile d'olive", description: "Savon naturel fabriqué à partir d'huile d'olive pure", price: 3.99, categoryId: 8, producerId: 1, image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?q=80&w=200", stock: 30 },
  { id: 6, name: "Herbes de Provence", description: "Mélange d'herbes aromatiques typiques de la région", price: 4.25, categoryId: 2, producerId: 1, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=200", stock: 50 },
  
  // Producteur 2 - Domaine Viticole Beausoleil (Catégorie: Boissons)
  { id: 7, name: "Vin Rouge Bordeaux 2018", description: "Vin rouge de Bordeaux millésimé 2018", price: 15.99, categoryId: 6, producerId: 2, image: "https://images.unsplash.com/photo-1553361371-9b22f78a0b98?q=80&w=200", stock: 36 },
  { id: 8, name: "Vin Blanc Sec", description: "Vin blanc sec aux notes fruitées", price: 12.50, categoryId: 6, producerId: 2, image: "https://images.unsplash.com/photo-1566754436893-98224ee84a07?q=80&w=200", stock: 24 },
  { id: 9, name: "Rosé de Provence", description: "Rosé léger et rafraîchissant", price: 9.99, categoryId: 6, producerId: 2, image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?q=80&w=200", stock: 18 },
  { id: 10, name: "Champagne Brut", description: "Champagne brut pour les occasions spéciales", price: 29.99, categoryId: 6, producerId: 2, image: "https://images.unsplash.com/photo-1592845345896-ae9eb9b24fc1?q=80&w=200", stock: 12 },
  { id: 11, name: "Cognac XO", description: "Cognac vieilli en fût de chêne pendant plus de 10 ans", price: 49.99, categoryId: 6, producerId: 2, image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?q=80&w=200", stock: 8 },
  { id: 12, name: "Jus de Raisin Artisanal", description: "Jus de raisin 100% naturel sans sucre ajouté", price: 4.99, categoryId: 6, producerId: 2, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=200", stock: 30 },
  
  // Producteur 3 - Les Jardins de Marie (Catégorie: Fruits, Légumes)
  { id: 13, name: "Panier de Légumes Bio", description: "Assortiment de légumes bio de saison", price: 18.50, categoryId: 2, producerId: 3, image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=200", stock: 15 },
  { id: 14, name: "Fraises Gariguette", description: "Fraises de variété Gariguette, sucrées et parfumées", price: 4.99, categoryId: 1, producerId: 3, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=200", stock: 20 },
  { id: 15, name: "Pommes Golden Bio", description: "Pommes Golden cultivées en agriculture biologique", price: 3.49, categoryId: 1, producerId: 3, image: "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?q=80&w=200", stock: 40 },
  { id: 16, name: "Carottes Nouvelles", description: "Carottes fraîchement récoltées avec leurs fanes", price: 2.99, categoryId: 2, producerId: 3, image: "https://images.unsplash.com/photo-1582515073490-39981397c445?q=80&w=200", stock: 25 },
  { id: 17, name: "Courgettes Bio", description: "Courgettes cultivées sans pesticides", price: 2.75, categoryId: 2, producerId: 3, image: "https://images.unsplash.com/photo-1596181525841-8e8633a839e6?q=80&w=200", stock: 30 },
  { id: 18, name: "Framboises Fraîches", description: "Framboises fraîchement cueillies", price: 4.50, categoryId: 1, producerId: 3, image: "https://images.unsplash.com/photo-1577069861033-55d04cec56ea?q=80&w=200", stock: 15 },
  
  // Producteur 4 - Ferme Laitière des Alpes (Catégorie: Produits Laitiers)
  { id: 19, name: "Fromage Raclette", description: "Fromage à raclette traditionnel de Savoie", price: 8.99, categoryId: 3, producerId: 4, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=200", stock: 20 },
  { id: 20, name: "Reblochon Fermier", description: "Reblochon AOP fabriqué à la ferme", price: 7.50, categoryId: 3, producerId: 4, image: "https://images.unsplash.com/photo-1631379578550-7038263db699?q=80&w=200", stock: 15 },
  { id: 21, name: "Yaourt Nature", description: "Yaourt nature onctueux fait à partir de lait entier", price: 0.99, categoryId: 3, producerId: 4, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=200", stock: 50 },
  { id: 22, name: "Tomme de Savoie", description: "Tomme de Savoie affinée pendant 2 mois", price: 9.99, categoryId: 3, producerId: 4, image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?q=80&w=200", stock: 18 },
  { id: 23, name: "Beurre de Baratte", description: "Beurre traditionnel fabriqué à la baratte", price: 3.49, categoryId: 3, producerId: 4, image: "https://images.unsplash.com/photo-1589985270958-a664e7df525d?q=80&w=200", stock: 25 },
  { id: 24, name: "Crème Fraîche Épaisse", description: "Crème fraîche épaisse 40% MG", price: 2.29, categoryId: 3, producerId: 4, image: "https://images.unsplash.com/photo-1554727242-741c14fa561c?q=80&w=200", stock: 30 },
  
  // Producteur 5 - Boulangerie Traditionnelle (Catégorie: Boulangerie)
  { id: 25, name: "Pain de Campagne", description: "Pain de campagne à la farine complète", price: 3.50, categoryId: 5, producerId: 5, image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc7b?q=80&w=200", stock: 20 },
  { id: 26, name: "Baguette Tradition", description: "Baguette tradition à la farine de blé française", price: 1.20, categoryId: 5, producerId: 5, image: "https://images.unsplash.com/photo-1568471173242-461f0a730452?q=80&w=200", stock: 40 },
  { id: 27, name: "Croissants Pur Beurre", description: "Croissants feuilletés au beurre AOP", price: 1.10, categoryId: 5, producerId: 5, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200", stock: 30 },
  { id: 28, name: "Pain aux Céréales", description: "Pain aux céréales riches en fibres", price: 2.99, categoryId: 5, producerId: 5, image: "https://images.unsplash.com/photo-1565181483357-af463a3bf009?q=80&w=200", stock: 15 },
  { id: 29, name: "Kouign-Amann", description: "Pâtisserie bretonne feuilletée au beurre et au sucre", price: 2.50, categoryId: 5, producerId: 5, image: "https://images.unsplash.com/photo-1505253468034-514d2507d914?q=80&w=200", stock: 12 },
  { id: 30, name: "Pain au Chocolat", description: "Pain au chocolat pur beurre avec chocolat noir", price: 1.30, categoryId: 5, producerId: 5, image: "https://images.unsplash.com/photo-1559622214-f8a9850965bb?q=80&w=200", stock: 25 },
  
  // Producteur 6 - Artisanat du Jura (Catégorie: Artisanat)
  { id: 31, name: "Jouet en Bois", description: "Jouet traditionnel en bois de hêtre", price: 19.99, categoryId: 8, producerId: 6, image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=200", stock: 10 },
  { id: 32, name: "Écharpe en Laine", description: "Écharpe tissée à la main en laine de mouton local", price: 24.99, categoryId: 8, producerId: 6, image: "https://images.unsplash.com/photo-1520903920243-1d242cb78075?q=80&w=200", stock: 15 },
  { id: 33, name: "Plateau en Bois", description: "Plateau en bois massif sculpté à la main", price: 29.99, categoryId: 8, producerId: 6, image: "https://images.unsplash.com/photo-1578966222624-a287075467b7?q=80&w=200", stock: 8 },
  { id: 34, name: "Cuillère en Bois", description: "Cuillère en bois d'olivier faite à la main", price: 9.99, categoryId: 8, producerId: 6, image: "https://images.unsplash.com/photo-1584565748853-ab5131edb3a6?q=80&w=200", stock: 20 },
  { id: 35, name: "Couverture Tissée", description: "Couverture tissée avec des motifs traditionnels", price: 49.99, categoryId: 8, producerId: 6, image: "https://images.unsplash.com/photo-1580301737543-ab63a2a55625?q=80&w=200", stock: 6 },
  { id: 36, name: "Boîte à Bijoux", description: "Boîte à bijoux en bois sculpté avec miroir", price: 34.99, categoryId: 8, producerId: 6, image: "https://images.unsplash.com/photo-1618220252344-8ec99ec624b1?q=80&w=200", stock: 10 },
  
  // Producteur 7 - Confiserie du Sud (Catégorie: Confiseries)
  { id: 37, name: "Calissons d'Aix", description: "Confiserie traditionnelle à base d'amandes et de melon confit", price: 7.99, categoryId: 7, producerId: 7, image: "https://images.unsplash.com/photo-1599639668422-4293fafbf5da?q=80&w=200", stock: 25 },
  { id: 38, name: "Nougat de Montélimar", description: "Nougat traditionnel aux amandes et au miel", price: 5.50, categoryId: 7, producerId: 7, image: "https://images.unsplash.com/photo-1593722819503-deac2fa6d3b3?q=80&w=200", stock: 20 },
  { id: 39, name: "Chocolats Assortis", description: "Assortiment de chocolats noirs, au lait et blancs", price: 12.99, categoryId: 7, producerId: 7, image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=200", stock: 15 },
  { id: 40, name: "Pâtes de Fruits", description: "Pâtes de fruits artisanales aux saveurs variées", price: 6.99, categoryId: 7, producerId: 7, image: "https://images.unsplash.com/photo-1582058372903-0e0cb73ee3e4?q=80&w=200", stock: 18 },
  { id: 41, name: "Berlingots de Carpentras", description: "Bonbons traditionnels à la menthe", price: 4.50, categoryId: 7, producerId: 7, image: "https://images.unsplash.com/photo-1581798459219-306e5febba26?q=80&w=200", stock: 30 },
  { id: 42, name: "Marrons Glacés", description: "Marrons glacés artisanaux en coffret", price: 14.99, categoryId: 7, producerId: 7, image: "https://images.unsplash.com/photo-1605287977617-ddd865d5f696?q=80&w=200", stock: 12 },
  
  // Producteur 8 - Boucherie Fermière (Catégorie: Viandes)
  { id: 43, name: "Saucisson Sec", description: "Saucisson sec affiné pendant 3 mois", price: 6.99, categoryId: 4, producerId: 8, image: "https://images.unsplash.com/photo-1600453147677-8365bbbf7e89?q=80&w=200", stock: 25 },
  { id: 44, name: "Entrecôte de Bœuf", description: "Entrecôte de bœuf maturée 21 jours", price: 19.99, categoryId: 4, producerId: 8, image: "https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?q=80&w=200", stock: 10 },
  { id: 45, name: "Jambon de Pays", description: "Jambon de pays affiné pendant 12 mois", price: 8.50, categoryId: 4, producerId: 8, image: "https://images.unsplash.com/photo-1524438418049-ab2acb7aa48f?q=80&w=200", stock: 15 },
  { id: 46, name: "Poulet Fermier", description: "Poulet fermier élevé en plein air", price: 12.99, categoryId: 4, producerId: 8, image: "https://images.unsplash.com/photo-1501200291289-c5a76c232e5f?q=80&w=200", stock: 8 },
  { id: 47, name: "Pâté de Campagne", description: "Pâté de campagne aux herbes fraîches", price: 5.99, categoryId: 4, producerId: 8, image: "https://images.unsplash.com/photo-1619221891908-a35017f22d75?q=80&w=200", stock: 20 },
  { id: 48, name: "Côtelettes d'Agneau", description: "Côtelettes d'agneau de pré-salé", price: 15.99, categoryId: 4, producerId: 8, image: "https://images.unsplash.com/photo-1608500218890-c4bfe1fe8d91?q=80&w=200", stock: 12 },
  { id: 49, name: "Terrine de Canard", description: "Terrine de canard aux figues", price: 7.50, categoryId: 4, producerId: 8, image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=200", stock: 18 },
  { id: 50, name: "Rillettes de Porc", description: "Rillettes de porc traditionnelles", price: 4.99, categoryId: 4, producerId: 8, image: "https://images.unsplash.com/photo-1623066798929-1094ccf883d7?q=80&w=200", stock: 22 },
];

