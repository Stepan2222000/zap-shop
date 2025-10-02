import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      <ProductCard
        id="1"
        slug="yamaha-filter-278003041"
        name="Масляный фильтр для двигателя"
        brand="Yamaha"
        sku="278003041"
        priceCurrentRub={1250}
        priceOldRub={1500}
        inStock={true}
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
      <ProductCard
        id="2"
        slug="honda-brake-pad-45022"
        name="Тормозные колодки задние"
        brand="Honda"
        sku="45022-K01-901"
        priceCurrentRub={3200}
        inStock={true}
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
      <ProductCard
        id="3"
        slug="polaris-belt-3211"
        name="Ремень вариатора усиленный"
        brand="Polaris"
        sku="3211154"
        priceCurrentRub={5800}
        inStock={false}
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
    </div>
  );
}
