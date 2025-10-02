import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-gray-50">
      <ProductCard
        id="1"
        slug="yamaha-filter-278003041"
        name="Масляный фильтр Yamaha для двигателя YZF-R1"
        brand="Yamaha"
        sku="278003041"
        priceCurrentRub={1250}
        priceOldRub={1500}
        inStock={true}
        dealType="hot"
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
      <ProductCard
        id="2"
        slug="honda-brake-pad-45022"
        name="Тормозные колодки Honda CBR задние"
        brand="Honda"
        sku="45022-K01-901"
        priceCurrentRub={3200}
        inStock={true}
        dealType="free-shipping"
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
      <ProductCard
        id="3"
        slug="polaris-belt-3211"
        name="Ремень вариатора Polaris усиленный"
        brand="Polaris"
        sku="3211154"
        priceCurrentRub={5800}
        priceOldRub={6900}
        inStock={false}
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
    </div>
  );
}
