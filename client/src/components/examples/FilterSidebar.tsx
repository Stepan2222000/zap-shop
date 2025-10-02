import FilterSidebar from '../FilterSidebar';
import { useState } from 'react';

export default function FilterSidebarExample() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>(['yamaha']);
  const [selectedVehicleTypes, setSelectedVehicleTypes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [inStock, setInStock] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  return (
    <div className="p-4">
      <FilterSidebar
        brands={[
          { value: 'yamaha', label: 'Yamaha', count: 156 },
          { value: 'honda', label: 'Honda', count: 142 },
          { value: 'polaris', label: 'Polaris', count: 98 },
          { value: 'sea-doo', label: 'Sea-Doo', count: 87 },
        ]}
        vehicleTypes={[
          { value: 'moto', label: 'Мотоциклы', count: 234 },
          { value: 'atv', label: 'Квадроциклы', count: 189 },
          { value: 'water', label: 'Водная техника', count: 156 },
          { value: 'auto', label: 'Автомобили', count: 267 },
        ]}
        categories={[
          { value: 'engine', label: 'Двигатель', count: 123 },
          { value: 'suspension', label: 'Подвеска', count: 89 },
          { value: 'electrical', label: 'Электрика', count: 67 },
          { value: 'body', label: 'Кузов', count: 54 },
        ]}
        selectedBrands={selectedBrands}
        selectedVehicleTypes={selectedVehicleTypes}
        selectedCategories={selectedCategories}
        inStock={inStock}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onBrandChange={(brand, checked) => {
          if (checked) {
            setSelectedBrands([...selectedBrands, brand]);
          } else {
            setSelectedBrands(selectedBrands.filter(b => b !== brand));
          }
        }}
        onVehicleTypeChange={(type, checked) => {
          if (checked) {
            setSelectedVehicleTypes([...selectedVehicleTypes, type]);
          } else {
            setSelectedVehicleTypes(selectedVehicleTypes.filter(t => t !== type));
          }
        }}
        onCategoryChange={(category, checked) => {
          if (checked) {
            setSelectedCategories([...selectedCategories, category]);
          } else {
            setSelectedCategories(selectedCategories.filter(c => c !== category));
          }
        }}
        onInStockChange={setInStock}
        onMinPriceChange={setMinPrice}
        onMaxPriceChange={setMaxPrice}
        onClearAll={() => {
          setSelectedBrands([]);
          setSelectedVehicleTypes([]);
          setSelectedCategories([]);
          setInStock(false);
          setMinPrice('');
          setMaxPrice('');
        }}
      />
    </div>
  );
}
