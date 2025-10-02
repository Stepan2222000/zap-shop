import Breadcrumbs from '../Breadcrumbs';

export default function BreadcrumbsExample() {
  return (
    <div className="p-4">
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Запчасти', href: '/parts' },
          { label: 'Yamaha', href: '/parts?brand=yamaha' },
          { label: 'Масляный фильтр 278003041' },
        ]}
      />
    </div>
  );
}
