const restaurants = [
    { id: "r1", name: "Dakshin Tiffins", cuisine: "South Indian", area: "Indiranagar", rating: 4.5, isOpen: true },
    { id: "r2", name: "Tandoor House", cuisine: "North Indian", area: "Koramangala", rating: 4.2, isOpen: true },
    { id: "r3", name: "Biryani Junction", cuisine: "Biryani", area: "HSR Layout", rating: 4.3, isOpen: true },
    { id: "r4", name: "Slice & Fry", cuisine: "Fast Food", area: "Whitefield", rating: 4.0, isOpen: false },
  ];

export function getRestaurants(){
    return restaurants;
}