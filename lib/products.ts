export type Product = {
  id: string
  name: string
  brand: string // We'll use this for 'Category'
  price: number
  image: string
  description: string
  category: string
  rating: number
  reviews: number
}

export const products: Product[] = [
  {
    id: "1",
    name: "IELTS Mastery: Writing 8.0+",
    brand: "IELTS Prep",
    price: 45000,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80\u0026w=1000\u0026auto=format\u0026fit=crop",
    description: "Complete guide to IELTS Writing Task 1 and 2 with personalized AI feedback on every essay.",
    category: "IELTS",
    rating: 4.9,
    reviews: 128,
  },
  {
    id: "2",
    name: "Ivy League Consulting Block",
    brand: "Consulting",
    price: 150000,
    image: "https://images.unsplash.com/photo-1523240715639-99f84d3e4210?q=80\u0026w=1000\u0026auto=format\u0026fit=crop",
    description: "One-on-one session with MIT/Oxford alumni focusing on your personal statement and hook.",
    category: "Admissions",
    rating: 5.0,
    reviews: 42,
  },
  {
    id: "3",
    name: "Full Scholarship Application Kit",
    brand: "Guides",
    price: 25000,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80\u0026w=1000\u0026auto=format\u0026fit=crop",
    description: "Templates, database of 500+ global scholarships, and winning essay examples.",
    category: "Scholarships",
    rating: 4.8,
    reviews: 95,
  },
  {
    id: "4",
    name: "IELTS Speaking: Peer Simulation",
    brand: "IELTS Prep",
    price: 15000,
    image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?q=80\u0026w=1000\u0026auto=format\u0026fit=crop",
    description: "Intensive 30-day course with daily simulated speaking tests and band score predictions.",
    category: "IELTS",
    rating: 4.9,
    reviews: 210,
  },
  {
    id: "5",
    name: "Common App Essay Review",
    brand: "Consulting",
    price: 65000,
    image: "https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80\u0026w=1000\u0026auto=format\u0026fit=crop",
    description: "Professional proofreading and narrative structural review for the US Common Application.",
    category: "Admissions",
    rating: 4.9,
    reviews: 56,
  },
  {
    id: "6",
    name: "Nateya Academy: Complete Hub",
    brand: "All-in-One",
    price: 450000,
    image: "https://images.unsplash.com/photo-1501503060809-54bc4151b939?q=80\u0026w=1000\u0026auto=format\u0026fit=crop",
    description: "Ultimate preparatory program including IELTS, SAT, and 12 months of application consulting.",
    category: "Comprehensive",
    rating: 5.0,
    reviews: 18,
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export async function fetchProducts(): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100))
  return products
}
