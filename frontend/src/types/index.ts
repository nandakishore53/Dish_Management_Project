export interface Dish {
  _id: string;
  dishId: number;
  dishName: string;
  imageUrl: string;
  description: string;
  category: string;
  price: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  _id: string;
  email: string;
  token: string;
}
