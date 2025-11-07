export const categories = [
  "Beverages",
  "Dairy", 
  "Fats & Oils",
  "Health & Wellness",
  "Meat & Poultry",
  "Pulses, Grains & Cereals",
  "World Food",
  "Confectionery",
  "Bakery",
  "Technology & Services",
  "Fresh Produce",
  "Frozen Food",
  "Seafood"
];

export const sectors = [
  "Food Manufacturing",
  "Food Service",
  "Retail",
  "Import/Export",
  "Distribution",
  "Technology",
  "Packaging"
];

export const mockExhibitors = [
  {
    id: 1,
    name: "Al Ain Farms",
    category: "Dairy",
    match: 95,
    products: ["Fresh Milk", "Yogurt", "Cheese", "Butter"],
    country: "UAE",
    stallId: "Hall 1 - A23"
  },
  {
    id: 2,
    name: "Emirates Food Industries",
    category: "Confectionery",
    match: 88,
    products: ["Chocolates", "Candies", "Gummies"],
    country: "UAE",
    stallId: "Hall 2 - B45"
  },
  {
    id: 3,
    name: "Gulf Beverages Co",
    category: "Beverages",
    match: 82,
    products: ["Juices", "Energy Drinks", "Soft Drinks"],
    country: "Saudi Arabia",
    stallId: "Hall 3 - C12"
  },
  {
    id: 4,
    name: "Arabian Spice Trading",
    category: "World Food",
    match: 78,
    products: ["Spices", "Herbs", "Seasonings"],
    country: "India",
    stallId: "Hall 4 - D67"
  },
  {
    id: 5,
    name: "Premium Oils International",
    category: "Fats & Oils",
    match: 75,
    products: ["Olive Oil", "Sunflower Oil", "Coconut Oil"],
    country: "Italy",
    stallId: "Hall 1 - A56"
  }
];

export const mockCompetitors = [
  {
    name: "Premium Dairy Co",
    category: "Dairy",
    stallId: "Hall 1 - A25",
    distance: "50m away",
    products: ["Organic Milk", "Greek Yogurt", "Artisan Cheese"],
    expectedVisitors: 450
  },
  {
    name: "Fresh Foods Ltd",
    category: "Dairy",
    stallId: "Hall 1 - A45",
    distance: "120m away",
    products: ["Lactose-Free Milk", "Probiotic Yogurt", "Cream"],
    expectedVisitors: 380
  },
  {
    name: "Global Dairy Solutions",
    category: "Dairy",
    stallId: "Hall 2 - B12",
    distance: "200m away",
    products: ["Milk Powder", "Condensed Milk", "Whey Protein"],
    expectedVisitors: 320
  }
];

export const mockTrendingProducts = [
  {
    name: "Plant-Based Alternatives",
    trend: "+45%",
    category: "Health & Wellness",
    description: "Growing demand for vegan and plant-based dairy alternatives"
  },
  {
    name: "Organic Dairy",
    trend: "+38%",
    category: "Dairy",
    description: "Increased consumer preference for organic and natural products"
  },
  {
    name: "Functional Beverages",
    trend: "+32%",
    category: "Beverages",
    description: "Drinks with added health benefits and nutrients"
  },
  {
    name: "Sustainable Packaging",
    trend: "+29%",
    category: "Technology & Services",
    description: "Eco-friendly and biodegradable packaging solutions"
  },
  {
    name: "Middle Eastern Cuisine",
    trend: "+27%",
    category: "World Food",
    description: "Rising global interest in authentic Middle Eastern flavors"
  }
];

export const mockCrowdData = {
  totalExpected: 1250,
  peakHours: ["10:00 AM - 12:00 PM", "2:00 PM - 4:00 PM"],
  visitorProfile: {
    retailers: 35,
    distributors: 28,
    importers: 22,
    foodService: 15
  },
  demographics: {
    "UAE": 40,
    "Saudi Arabia": 25,
    "Other GCC": 20,
    "International": 15
  }
};