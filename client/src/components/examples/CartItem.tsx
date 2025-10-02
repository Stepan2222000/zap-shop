import CartItem from '../CartItem';
import { useState } from 'react';

export default function CartItemExample() {
  const [quantity, setQuantity] = useState(2);

  return (
    <div className="p-4 max-w-2xl">
      <CartItem
        id="1"
        slug="yamaha-filter-278003041"
        name="Масляный фильтр для двигателя"
        brand="Yamaha"
        sku="278003041"
        priceRub={1250}
        quantity={quantity}
        onQuantityChange={(id, q) => setQuantity(q)}
        onRemove={(id) => console.log('Remove:', id)}
      />
    </div>
  );
}
