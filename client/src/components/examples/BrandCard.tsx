import BrandCard from '../BrandCard';

export default function BrandCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      <BrandCard name="Yamaha" slug="yamaha" />
      <BrandCard name="Honda" slug="honda" />
      <BrandCard name="Sea-Doo" slug="sea-doo" />
      <BrandCard name="Polaris" slug="polaris" />
    </div>
  );
}
