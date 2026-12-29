const inventory = {
  m1: { quantity: 40, isAvailable: true },
  m2: { quantity: 50, isAvailable: true },
  m3: { quantity: 100, isAvailable: true },
  m4: { quantity: 25, isAvailable: true },
  m5: { quantity: 3, isAvailable: true },
  m6: { quantity: 0, isAvailable: false },
  m7: { quantity: 30, isAvailable: true },
  m8: { quantity: 35, isAvailable: true },
  m9: { quantity: 20, isAvailable: true },
  m10: { quantity: 15, isAvailable: true },
  m11: { quantity: 60, isAvailable: true },
};

export function getStock(itemId){
    return inventory[itemId]
}