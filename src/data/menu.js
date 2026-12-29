const menuItems = [
  { id: "m1", restaurantId: "r1", name: "Masala Dosa", category: "Breakfast", price: 90, isVeg: true },
  { id: "m2", restaurantId: "r1", name: "Idli Vada", category: "Breakfast", price: 70, isVeg: true },
  { id: "m3", restaurantId: "r1", name: "Filter Coffee", category: "Beverages", price: 40, isVeg: true },

  { id: "m4", restaurantId: "r2", name: "Paneer Tikka", category: "Starters", price: 220, isVeg: true },
  { id: "m5", restaurantId: "r2", name: "Chicken 65", category: "Starters", price: 240, isVeg: false },
  { id: "m6", restaurantId: "r2", name: "Gulab Jamun", category: "Desserts", price: 80, isVeg: true },

  { id: "m7", restaurantId: "r3", name: "Veg Biryani", category: "Main Course", price: 200, isVeg: true },
  { id: "m8", restaurantId: "r3", name: "Chicken Biryani", category: "Main Course", price: 280, isVeg: false },
  { id: "m9", restaurantId: "r3", name: "Gulab Jamun", category: "Desserts", price: 90, isVeg: true },

  { id: "m10", restaurantId: "r4", name: "Margherita Pizza", category: "Main Course", price: 250, isVeg: true },
  { id: "m11", restaurantId: "r4", name: "French Fries", category: "Sides", price: 120, isVeg: true },
];



export function getMenu(){
    return menuItems
}