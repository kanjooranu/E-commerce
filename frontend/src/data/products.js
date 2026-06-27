const sampleProducts = [
  {
    _id: "1",
    name: "Premium Smartphone",
    category: "Electronics",
    description:
      "Flagship smartphone with AMOLED display, 5G connectivity and 108MP camera.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    price: 799,
    discountPercent: 15,
    featured: true,
    inStock: true,
    stockQuantity: 15,
    ratings: [5, 5, 4, 5, 5],
    tags: ["5G", "AMOLED", "128GB"],
  },

  {
    _id: "2",
    name: "Gaming Laptop",
    category: "Computers",
    description:
      "RTX gaming laptop with Ryzen processor and 165Hz display.",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    price: 1499,
    discountPercent: 10,
    featured: true,
    inStock: true,
    stockQuantity: 9,
    ratings: [5, 5, 5, 4],
    tags: ["RTX", "Gaming", "Ryzen"],
  },

  {
    _id: "3",
    name: "Wireless Headphones",
    category: "Audio",
    description:
      "Noise cancelling wireless headphones with 40 hour battery.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    price: 199,
    discountPercent: 20,
    featured: false,
    inStock: true,
    stockQuantity: 30,
    ratings: [5, 4, 5],
    tags: ["ANC", "Bluetooth"],
  },

  {
    _id: "4",
    name: "Smart Watch",
    category: "Wearables",
    description:
      "Fitness smartwatch with heart-rate monitor and GPS.",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
    price: 249,
    discountPercent: 12,
    featured: false,
    inStock: true,
    stockQuantity: 20,
    ratings: [5, 4, 4],
    tags: ["GPS", "Fitness"],
  },

  {
    _id: "5",
    name: "Mechanical Keyboard",
    category: "Accessories",
    description:
      "RGB mechanical keyboard with hot-swappable switches.",
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800",
    price: 129,
    discountPercent: 5,
    featured: false,
    inStock: true,
    stockQuantity: 18,
    ratings: [5, 5, 5],
    tags: ["RGB", "Mechanical"],
  },

  {
    _id: "6",
    name: "Mirrorless Camera",
    category: "Photography",
    description:
      "Professional mirrorless camera with 4K recording and fast autofocus.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
    price: 1099,
    discountPercent: 8,
    featured: true,
    inStock: true,
    stockQuantity: 6,
    ratings: [5, 5, 4, 5],
    tags: ["4K", "Mirrorless"],
  },
];

export default sampleProducts;