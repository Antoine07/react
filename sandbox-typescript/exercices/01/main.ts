export function total(price: number, quantity: string) {
  return price + quantity
}

export default function run() {
  return total(12.5, '3')
}
