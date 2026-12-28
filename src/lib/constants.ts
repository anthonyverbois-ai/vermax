export const BUSINESS = {
  name: "La Pause Laverie",
  tagline: "Votre laverie automatique à Compiègne",
  address: {
    street: "77 Rue du Bataillon de France",
    city: "Compiègne",
    region: "Hauts-de-France",
    postalCode: "60200",
  },
  phone: "0647428949",
  phoneDisplay: "06 47 42 89 49",
  email: "sophiebuchaille@gmail.com",
  owner: "Sophie Buchaille",
  siret: "123 456 789 00012",
  hours: "6h00 – 22h00, 7j/7",
  whatsapp: {
    number: "33647428949",
    defaultMessage: "Bonjour, je souhaite des informations sur vos services.",
    pickupMessage: "Bonjour, je souhaite réserver un ramassage de linge.",
    pmrMessage: "Information rampe d'accès PMR :",
  },
  instagram: {
    url: "https://www.instagram.com/lapauselaverie/",
    handle: "@lapauselaverie",
    name: "la pause laverie",
    widgetIframeUrl: "", // Remplacez par le lien iframe LightWidget / Behold / Elfsight une fois créé
  },
  pricing: {
    laverie: [
      { label: "Lavage 10 kg", price: "6 €" },
      { label: "Lavage 15 kg", price: "8 €" },
      { label: "Lavage 20 kg", price: "12 €" },
      { label: "Séchage", price: "2,50 € / 10 min" },
    ],
    // Blanchisserie — tarifs à la pièce (grille validée par Sophie le 6 nov. 2026)
    // repasse: null = repassage non proposé pour cet article
    literie: [
      { label: "Couette 1 personne", price: "15 €" },
      { label: "Couette 2 personnes", price: "20 €" },
      { label: "Oreiller (unité)", price: "8 €" },
      { label: "Traversin", price: "10 €" },
      { label: "2 oreillers", price: "15 €" },
      { label: "2 oreillers + 1 traversin", price: "23 €" },
    ],
    lingeMaison: [
      { label: "Taie d'oreiller", plie: "1 €", repasse: "2 €" },
      { label: "Drap 1 personne", plie: "3 €", repasse: "4 €" },
      { label: "Drap 2 personnes", plie: "4 €", repasse: "5 €" },
      { label: "Drap-housse 1 personne", plie: "3,50 €", repasse: "4 €" },
      { label: "Drap-housse 2 personnes", plie: "4 €", repasse: "5 €" },
      { label: "Housse de couette 1 personne", plie: "5 €", repasse: "6 €" },
      { label: "Housse de couette 2 personnes", plie: "6 €", repasse: "7 €" },
      { label: "Serviette de toilette", plie: "2 €", repasse: null },
      { label: "Drap de bain", plie: "3 €", repasse: null },
      { label: "Tapis de bain", plie: "3 €", repasse: null },
      { label: "Torchon", plie: "1 €", repasse: "1,50 €" },
      { label: "Nappe", plie: "3 €", repasse: "5 €" },
    ],
    forfaits: [
      { name: "Petite panière", poids: "Jusqu'à 3 kg", plie: "15 €", repasse: "25 €" },
      { name: "Panière moyenne", poids: "Jusqu'à 5 kg", plie: "25 €", repasse: "40 €" },
      { name: "Grande panière", poids: "Jusqu'à 8 kg", plie: "35 €", repasse: "55 €" },
    ],
  },
} as const;
