import productDogFood from '@/assets/product-dog-food.jpg';
import productCatFood from '@/assets/product-cat-food.jpg';
import productToy from '@/assets/product-toy.jpg';
import productTreats from '@/assets/product-treats.jpg';
import productGrooming from '@/assets/product-grooming.jpg';

export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  category: string;
  rating: number;
  reviewCount: number;
  badge?: string;
}

export const products: Product[] = [
  { id: 'cat-1', name: 'Salmon Delight Cat Food', image: productCatFood, price: 29.99, originalPrice: 38.99, category: 'Cat Food', rating: 4.8, reviewCount: 142, badge: 'Best Seller' },
  { id: 'cat-2', name: 'Tuna Supreme Cat Food', image: productCatFood, price: 32.99, originalPrice: 42.99, category: 'Cat Food', rating: 4.6, reviewCount: 98 },
  { id: 'cat-3', name: 'Chicken Feast Cat Food', image: productCatFood, price: 27.99, originalPrice: 35.99, category: 'Cat Food', rating: 4.5, reviewCount: 76 },
  { id: 'cat-4', name: 'Indoor Formula Cat Food', image: productCatFood, price: 34.99, originalPrice: 44.99, category: 'Cat Food', rating: 4.7, reviewCount: 113 },
  { id: 'cat-5', name: 'Kitten Growth Formula', image: productCatFood, price: 28.99, originalPrice: 36.99, category: 'Cat Food', rating: 4.9, reviewCount: 201, badge: 'Top Rated' },
  { id: 'cat-6', name: 'Grain-Free Cat Mix', image: productCatFood, price: 36.99, originalPrice: 47.99, category: 'Cat Food', rating: 4.4, reviewCount: 64 },
  { id: 'dog-1', name: 'Beef & Rice Dog Food', image: productDogFood, price: 44.99, originalPrice: 57.99, category: 'Dog Food', rating: 4.7, reviewCount: 189 },
  { id: 'dog-2', name: 'Lamb & Veggie Dog Food', image: productDogFood, price: 47.99, originalPrice: 61.99, category: 'Dog Food', rating: 4.8, reviewCount: 156, badge: 'Best Seller' },
  { id: 'dog-3', name: 'Puppy Formula Dog Food', image: productDogFood, price: 39.99, originalPrice: 51.99, category: 'Dog Food', rating: 4.9, reviewCount: 234, badge: 'Top Rated' },
  { id: 'dog-4', name: 'Weight Control Dog Food', image: productDogFood, price: 49.99, originalPrice: 64.99, category: 'Dog Food', rating: 4.5, reviewCount: 87 },
  { id: 'dog-5', name: 'Active Plus Dog Food', image: productDogFood, price: 52.99, originalPrice: 68.99, category: 'Dog Food', rating: 4.6, reviewCount: 112 },
  { id: 'dog-6', name: 'Grain Free Dog Food', image: productDogFood, price: 54.99, originalPrice: 71.99, category: 'Dog Food', rating: 4.4, reviewCount: 73 },
  { id: 'toy-1', name: 'Interactive Ball Launcher', image: productToy, price: 24.99, originalPrice: 32.99, category: 'Toys', rating: 4.6, reviewCount: 198 },
  { id: 'toy-2', name: 'Squeaky Plush Bone', image: productToy, price: 12.99, originalPrice: 16.99, category: 'Toys', rating: 4.3, reviewCount: 145 },
  { id: 'toy-3', name: 'Puzzle Feeder Toy', image: productToy, price: 19.99, originalPrice: 25.99, category: 'Toys', rating: 4.8, reviewCount: 267, badge: 'Best Seller' },
  { id: 'toy-4', name: 'Rope Tug Toy', image: productToy, price: 9.99, originalPrice: 12.99, category: 'Toys', rating: 4.2, reviewCount: 89 },
  { id: 'treat-1', name: 'Chicken Jerky Treats', image: productTreats, price: 14.99, originalPrice: 19.99, category: 'Treats', rating: 4.9, reviewCount: 312, badge: 'Top Rated' },
  { id: 'treat-2', name: 'Dental Chew Sticks', image: productTreats, price: 18.99, originalPrice: 24.99, category: 'Treats', rating: 4.7, reviewCount: 178 },
  { id: 'treat-3', name: 'Salmon Bites Treats', image: productTreats, price: 16.99, originalPrice: 21.99, category: 'Treats', rating: 4.5, reviewCount: 94 },
  { id: 'treat-4', name: 'Training Mini Treats', image: productTreats, price: 11.99, originalPrice: 15.99, category: 'Treats', rating: 4.6, reviewCount: 203 },
  { id: 'groom-1', name: 'Deshedding Brush Pro', image: productGrooming, price: 22.99, originalPrice: 29.99, category: 'Grooming', rating: 4.8, reviewCount: 156, badge: 'Best Seller' },
  { id: 'groom-2', name: 'Organic Pet Shampoo', image: productGrooming, price: 15.99, originalPrice: 20.99, category: 'Grooming', rating: 4.6, reviewCount: 134 },
  { id: 'groom-3', name: 'Nail Clipper Kit', image: productGrooming, price: 13.99, originalPrice: 17.99, category: 'Grooming', rating: 4.4, reviewCount: 87 },
  { id: 'groom-4', name: 'Ear Cleaning Solution', image: productGrooming, price: 11.99, originalPrice: 15.99, category: 'Grooming', rating: 4.3, reviewCount: 62 },
];

export const categories = ['All', 'Cat Food', 'Dog Food', 'Toys', 'Treats', 'Grooming'];
