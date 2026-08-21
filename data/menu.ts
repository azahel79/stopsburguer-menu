export type MenuItem = {
  name: string;
  price: number;
  detail?: string;
  featured?: boolean;
};

export type MenuSubsection = {
  title: string;
  items: MenuItem[];
};

export type PriceTier = {
  label: string;
  price: number;
  note?: string;
};

export type Combo = {
  name: string;
  detail?: string;
  price: number;
};

export type Spotlight = {
  name: string;
  price: number;
  /** Temporary stock photo — swap for real product photography when available. */
  photo: string;
};

export type MenuCategory = {
  id: string;
  shortTitle: string;
  title: string;
  /** Path under /public/brand — the large signage icon on the category page and SideNav */
  heroIcon: string;
  kind: "tiered" | "list" | "combo-grid";
  intro?: string;
  tiers?: PriceTier[];
  ingredients?: string[];
  flavors?: string[];
  items?: MenuItem[];
  subsections?: MenuSubsection[];
  combos?: Combo[];
  note?: string;
  /** The single priciest dish in this category, shown with a photo. */
  spotlight?: Spotlight;
};

export const menuCategories: MenuCategory[] = [
  {
    id: "pizzas",
    shortTitle: "Pizzas",
    title: "Pizza Grande",
    heroIcon: "/brand/pizza.png",
    spotlight: {
      name: "Carnívora",
      price: 189,
      photo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=70&auto=format&fit=crop",
    },
    kind: "tiered",
    tiers: [
      { label: "1 Ingrediente", price: 115 },
      { label: "2 Ingredientes", price: 145 },
      { label: "3 a 5 Ingredientes", price: 165 },
      { label: "Orillas", price: 65, note: "Queso, queso crema, salchicha" },
    ],
    ingredients: [
      "Peperoni",
      "Pollo",
      "Jamón",
      "Salchicha norteña",
      "Chorizo",
      "Cebolla",
      "Champiñón",
      "Aceituna Negra",
      "Piña",
      "Pimiento verde",
      "Jalapeño",
      "Queso Crema",
      "Blue Chesse",
      "Parmesano",
    ],
    subsections: [
      {
        title: "Pizza Clásica",
        items: [
          { name: "Hawaiana", detail: "Salsa de tomate, Queso Manchego, Jamón, Piña", price: 115 },
          { name: "Pepperoni", detail: "Salsa de tomate, Queso Manchego, pepperoni", price: 115 },
        ],
      },
      {
        title: "Pizza Especialidades",
        items: [
          { name: "Hawaiana Hot", detail: "Salsa de tomate, Queso Manchego, Jamón, Piña, Jalapeño", price: 165 },
          { name: "Hawaiana Especial", detail: "Salsa de tomate, Queso Manchego, Jamón, Piña, Jalapeño y chorizo", price: 165 },
          { name: "Hawaina Pulparindo", detail: "Salsa de tomate, Queso manchego, Jamón, piña y salsa pulparindo", price: 165 },
          { name: "Chicken BBQ", detail: "Salsa de tomate, Queso Manchego, piña, pedacitos de pollo, salsa Bbq", price: 165 },
          { name: "Tropical", detail: "Salsa de tomate, Queso Manchego, Jamón, Piña, Jalapeño y Tocino", price: 165 },
          { name: "Super Pepperoni", detail: "Salsa de tomate, Queso manchego, extra pepperoni", price: 165 },
          { name: "Super Meat", detail: "Salsa de tomate, Queso manchego, Pepperoni, Chorizo, Jamón, salchicha norteña y pimiento verde", price: 165 },
          { name: "3 Meats", detail: "Salsa de tomate, Queso manchego, Peperoni, Chorizo, Jamón", price: 165 },
          { name: "Vegetariana", detail: "Salsa de tomate, Queso manchego, Champiñón, cebolla, jitomate, aceituna negra, pimiento verde", price: 165 },
          { name: "Super Cheese", detail: "Salsa de tomate, Queso manchego, blue chesse, Queso Crema y Queso Parmesano", price: 165 },
          { name: "Meat Delizima", detail: "Salsa de tomate, Queso manchego, Pepperoni, Jamón, pimiento verde, Aceituna Negra, Champiñón y Cebolla", price: 165 },
          { name: "Mexicana", detail: "Salsa de tomate, Queso manchego, Pimiento verde, cebolla, chorizo, jalapeño y salchicha norteña", price: 145 },
          { name: "Honolulu", detail: "Salsa de tomate, Queso manchego, jamón, piña, salsa mango habanero, tocino, pedacitos de pollo", price: 165 },
          { name: "Champi", detail: "Salsa de tomate, Queso crema, champiñones, parmesano", price: 165 },
          { name: "Norteña", detail: "Salsa de tomate, Queso manchego, salchicha norteña, pepperoni, tocino, cebolla, jalapeño", price: 165 },
          { name: "Ranchera", detail: "Salsa de tomate, Queso Manchego, cebolla, chorizo, salchicha norteña, habanero", price: 165 },
          { name: "4 Estaciones", detail: "Pepperoni, hawaiana, chorizo, champiñón", price: 145 },
        ],
      },
      {
        title: "Pizza Deluxe",
        items: [
          { name: "Boneless", detail: "Salsa de tomate, Queso Manchego, boneless, salsa a elegir y ranch", price: 189, featured: true },
          { name: "Carnívora", detail: "Salsa de tomate, Queso Manchego, pepperoni, jamón, tocino, chorizo, salchicha norteña, chorizo argentino", price: 189, featured: true },
          { name: "Americana", detail: "Salsa de tomate, Queso Manchego, papas francesas, aros de cebolla, dedos de queso, pollo, Bbq, queso cheddar, ranch", price: 189, featured: true },
          { name: "Pastor", detail: "Salsa de tomate, Queso Manchego, carne al pastor", price: 189, featured: true },
          { name: "Chilorio", detail: "Salsa de tomate, Queso Manchego, chilorio, habanero", price: 189, featured: true },
          { name: "Boloñesa", detail: "Salsa de tomate, Queso Manchego, carne boloñesa, queso parmesano", price: 189, featured: true },
          { name: "Nutella", detail: "Nutella, plátano, lunetas y bombones", price: 189, featured: true },
        ],
      },
    ],
  },
  {
    id: "hamburguesas",
    shortTitle: "Burgers",
    title: "Hamburguesas",
    heroIcon: "/brand/hamburguesa.png",
    spotlight: {
      name: "Doble",
      price: 95,
      photo: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=70&auto=format&fit=crop",
    },
    kind: "list",
    subsections: [
      {
        title: "Hamburguesa Clásica",
        items: [
          { name: "Sencilla", detail: "Carne, Vegetales y Queso Americano", price: 69 },
          { name: "Hawaiana", detail: "Carne, Vegetales, Jamón, Piña, Queso Americano y Queso manchego", price: 75 },
          { name: "Tocino BBQ", detail: "Carne, Vegetales, Tocino, Salsa Bbq, Queso Americano y Queso manchego", price: 75 },
          { name: "Champiñones", detail: "Carne, Vegetales, champiñón y Queso manchego", price: 75 },
          { name: "Choriqueso", detail: "Carne, Vegetales, Chorizo y Queso manchego", price: 75 },
          { name: "3 Quesos", detail: "Carne, Vegetales, Queso Americano, Queso Mozzarella y Queso manchego", price: 75 },
          { name: "Pollo", detail: "Medallón de pechuga de pollo, Vegetales, Queso Americano", price: 75 },
          { name: "Mermelada de Tocino", detail: "Carne, Vegetales, Queso Americano, mermelada de tocino", price: 75 },
          { name: "Burger Pizza", detail: "Carne, mezcla de quesos y pepperoni", price: 75 },
        ],
      },
      {
        title: "Hamburguesas Especiales",
        items: [
          { name: "Doble", detail: "Doble Carne, Vegetales, Doble Queso Americano y Queso Manchego", price: 95, featured: true },
          { name: "Aros de Cebolla", detail: "Carne, Vegetales, Tocino, Queso americano, manchego BBQ y Aros de Cebolla", price: 95, featured: true },
          { name: "Super Stop", detail: "Carne, Vegetales, Jamón, Salchicha Norteña, Tocino, Queso Americano y Queso manchego", price: 95, featured: true },
          { name: "Tenders", detail: "Tenders más salsa de tu elección, vegetales", price: 95, featured: true },
          { name: "Tropical", detail: "Carne, Vegetales, Jamón, tocino, piña, queso americano y queso manchego", price: 95, featured: true },
          { name: "Norteña", detail: "Carne, Vegetales, salchicha norteña, chorizo y guacamole", price: 95, featured: true },
          { name: "Super Chicken", detail: "Boneless, Vegetales, queso americano, queso manchego y aderezo a elegir", price: 95, featured: true },
          { name: "Argentina", detail: "Chorizo argentino, vegetales y guacamole", price: 95, featured: true },
        ],
      },
    ],
    note: "*Vegetales: lechuga, jitomate, cebolla, pepinillos, jalapeño.",
  },
  {
    id: "chicken-zone",
    shortTitle: "Chicken",
    title: "Chicken Zone",
    heroIcon: "/brand/chicken-zone.png",
    // Note: featuring Alitas ($89) here instead of the pricier Tenders 6
    // pzas ($149) — couldn't verify an accurate tenders stock photo, and a
    // wrong photo is worse than a slightly-off price ranking.
    spotlight: {
      name: "Alitas",
      price: 89,
      photo: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=800&q=70&auto=format&fit=crop",
    },
    kind: "tiered",
    tiers: [
      { label: "Alitas", price: 89 },
      { label: "Boneless", price: 89 },
      { label: "Hot Chicken", price: 85 },
      { label: "Tenders 4 pzas", price: 109 },
      { label: "Tenders 6 pzas", price: 149 },
    ],
    note: "Todos van acompañados de aderezo ranch y zanahoria.",
    flavors: [
      "BBQ",
      "BBQ Spicy",
      "Pimienta Limón",
      "Búfalo",
      "Xtra Hot",
      "Valentina",
      "Mango Habanero",
      "Pulparindo",
      "Tamarindo Habanero",
      "Parmesano",
      "Salsa Ajo Parmesano",
      "Piquín Limón",
      "Mostaza Miel",
      "Ranch Habanero",
      "Tajín",
      "Botonera",
      "Salsa Tajín",
    ],
  },
  {
    id: "snacks",
    shortTitle: "Snacks",
    title: "Snacks",
    heroIcon: "/brand/snacks.png",
    spotlight: {
      name: "Nachos Super Stop",
      price: 99,
      photo: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=800&q=70&auto=format&fit=crop",
    },
    kind: "list",
    items: [
      { name: "Dedos de Queso", price: 85 },
      { name: "Nuggets", price: 69 },
      { name: "Aros de Cebolla", price: 75 },
      { name: "Nachos", price: 59 },
      { name: "Nachos Stop", detail: "Tocino, jalapeño y chedar", price: 79 },
      { name: "Nachos Super Stop", detail: "Nachos, tocino, carne molida, jalapeño y chedar", price: 99, featured: true },
      { name: "Cheese Pops", detail: "Deditos de pan rellenos de queso, espolvoreados con parmesano y acompañados de salsa de pizza", price: 75 },
      { name: "Salchi Pops", detail: "Deditos de pan rellenos de salchicha, espolvoreados con parmesano y acompañados de salsa de pizza", price: 75 },
    ],
  },
  {
    id: "pastas-ensaladas",
    shortTitle: "Pastas",
    title: "Pastas, Ensaladas y Papa al Horno",
    heroIcon: "/brand/pastas.png",
    kind: "list",
    items: [
      {
        name: "Papa Pizza al Horno",
        detail: "Delicioso puré de papa gratinado con queso y cubierta con los ingredientes de tu elección, hasta 5 ingredientes",
        price: 99,
        featured: true,
      },
    ],
    subsections: [
      {
        title: "Pastas",
        items: [
          { name: "Boloñesa", price: 99 },
          { name: "4 Quesos", price: 99 },
          { name: "Champiñones y Tocino", price: 99 },
        ],
      },
      {
        title: "Ensaladas",
        items: [
          { name: "Ensalada César", price: 69 },
          { name: "Ensalada César con Pollo", price: 79 },
          { name: "Ensalada Boneless", price: 99 },
        ],
      },
    ],
  },
  {
    id: "fries",
    shortTitle: "Fries",
    title: "Fries",
    heroIcon: "/brand/fries.png",
    spotlight: {
      name: "Gajos de Papa Boloñesa",
      price: 149,
      photo: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=70&auto=format&fit=crop",
    },
    kind: "list",
    subsections: [
      {
        title: "Francesas",
        items: [
          { name: "Francesas", price: 49 },
          { name: "Francesas, Pimienta Limón o Parmesano", price: 59 },
          { name: "Francesas Stop", detail: "Francesas, tocino y chedar", price: 75 },
          { name: "Francesas Super Stop", detail: "Francesas, tocino, carne molida, jalapeños y chedar", price: 99 },
          { name: "Francesas de la Casa", detail: "Francesas, tocino, champiñón, piña, mezcla de quesos gratinados, chedar", price: 129, featured: true },
          { name: "Francesas Boloñesa", detail: "Francesas, carne boloñesa, chedar, parmesano, jalapeño", price: 139, featured: true },
        ],
      },
      {
        title: "Gajos de Papa",
        items: [
          { name: "Gajos de Papa", price: 59 },
          { name: "Gajos de Papa, Pimienta Limón o Parmesano", price: 69 },
          { name: "Gajos de Papa Stop", detail: "Gajos, tocino y chedar", price: 85 },
          { name: "Gajos de Papa Super Stop", detail: "Gajos, tocino, carne molida, jalapeños y chedar", price: 109 },
          { name: "Gajos de Papa de la Casa", detail: "Gajos, tocino, champiñón, piña, mezcla de quesos gratinados, chedar", price: 139, featured: true },
          { name: "Gajos de Papa Boloñesa", detail: "Gajos, carne boloñesa, chedar, parmesano, jalapeño", price: 149, featured: true },
        ],
      },
      {
        title: "Otras",
        items: [
          { name: "Salchipapas", detail: "Francesas, salchicha, chedar, catsup y mayonesa", price: 99 },
          { name: "Búfalo Fries", detail: "Francesas, orden de boneless bañados en salsa búfalo o de tu elección, ranch y chedar", price: 139, featured: true },
        ],
      },
    ],
  },
  {
    id: "hot-dog-jumbo",
    shortTitle: "Hot Dogs",
    title: "Hot Dog Jumbo",
    heroIcon: "/brand/hot-dogs.png",
    spotlight: {
      name: "Monster",
      price: 119,
      photo: "https://images.unsplash.com/photo-1612392062631-94dd858cba88?w=800&q=70&auto=format&fit=crop",
    },
    kind: "list",
    subsections: [
      {
        title: "Clásico",
        items: [
          { name: "Hawaiano", detail: "Salchicha de res, jamón, piña y mezcla de queso", price: 99 },
          { name: "Tocino BBQ", detail: "Salchicha de res, tocino, Bbq y mezcla de queso", price: 99 },
          { name: "Mermelada Tocino", detail: "Salchicha de res, mermelada de tocino y mezcla de quesos", price: 99 },
          { name: "Pizza Dog", detail: "Salchicha de res, mezcla de quesos, peperoni y un dip de salsa de pizza", price: 99 },
          { name: "Choriqueso", detail: "Salchicha de res, chorizo y mezcla de quesos", price: 99 },
          { name: "Champiñón", detail: "Salchicha de res, champiñón y mezcla de quesos", price: 99 },
          { name: "3 Quesos", detail: "Salchicha de res, queso crema, gouda, parmesano", price: 99 },
        ],
      },
      {
        title: "Especial",
        items: [
          { name: "Norteño", detail: "Salchicha norteña, guacamole, chorizo, mezcla de quesos", price: 119 },
          { name: "Argentino", detail: "Chorizo argentino, guacamole y mezcla de quesos", price: 119 },
          { name: "Chetos Flaming Hot", detail: "Salchicha de res, queso chedar y chetos flaming hot", price: 119 },
          { name: "Doritos", detail: "Salchicha de res, queso chedar y doritos", price: 119 },
          { name: "Aros de Cebolla", detail: "Salchicha de res, mermelada de tocino, aros de cebolla y mezcla de quesos", price: 119 },
          { name: "Boloñesa", detail: "Salchicha de res, carne boloñesa, chedar, jalapeño y parmesano", price: 119 },
          { name: "Pollo", detail: "Boneless bañados en salsa de tu elección, mezcla de quesos y ranch", price: 119, featured: true },
          { name: "Tropical", detail: "Salchicha de res, piña, jamón, tocino y mezcla de quesos", price: 119 },
          { name: "Dogo Stop", detail: "Salchicha norteña, jamón, tocino y mezcla de quesos", price: 119 },
          { name: "Champi", detail: "Salchicha de res, queso crema, champiñones, queso gouda y parmesano", price: 119 },
          { name: "Monster", detail: "Salchicha norteña, chorizo, jamón, tocino, champiñón y mezcla de quesos", price: 119, featured: true },
        ],
      },
    ],
  },
  {
    id: "paquetes",
    shortTitle: "Paquetes",
    title: "Paquetes",
    heroIcon: "/brand/paquetes.png",
    spotlight: {
      name: "Kilo de Boneless",
      price: 459,
      photo: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800&q=70&auto=format&fit=crop",
    },
    kind: "combo-grid",
    combos: [
      { name: "Hamburguesa clásica", detail: "papas y refresco", price: 115 },
      { name: "Hamburguesa especialidad", detail: "papas y refresco", price: 135 },
      { name: "Boneless o alitas", detail: "papas y refresco", price: 125 },
      { name: "Kilo de Boneless", detail: "papas y refresco", price: 459 },
      { name: "Kilo de alitas", detail: "papas y refresco", price: 315 },
      { name: "Hot dog clásico", detail: "papas y refresco", price: 125 },
      { name: "Hot dog especialidad", detail: "papas y refresco", price: 139 },
      { name: "Pizza clásica", detail: "papas y refresco", price: 199 },
      { name: "Pizza clásica", detail: "alitas y refresco", price: 239 },
      { name: "Pizza especialidad", detail: "papas y refresco", price: 245 },
      { name: "Pizza especialidad", detail: "alitas y refresco", price: 279 },
      { name: "Pizza deluxe", detail: "papas y refresco", price: 279 },
      { name: "Pizza deluxe", detail: "alitas y refresco", price: 309 },
      { name: "2 pizzas clásicas", detail: "papas y refresco", price: 299 },
      { name: "2 pizzas clásicas", detail: "alitas y refresco", price: 345 },
      { name: "2 pizzas especialidad", detail: "papas y refresco", price: 399 },
      { name: "2 pizzas especialidad", detail: "alitas y refresco", price: 449 },
      { name: "2 pizzas deluxe", detail: "papas y refresco", price: 449 },
      { name: "2 pizzas deluxe", detail: "alitas y refresco", price: 499 },
      { name: "1 pizza clásica", detail: "pasta o papa pizza, refresco y nuggets", price: 319 },
      { name: "2 pizzas clásicas", detail: "pasta o papa pizza, refresco y nuggets", price: 429 },
    ],
    note: "*No aplica con pizza de Boneless.",
  },
];
