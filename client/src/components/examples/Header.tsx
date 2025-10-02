import Header from '../Header';

export default function HeaderExample() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header cartItemCount={3} onSearchClick={() => console.log('Search clicked')} />
    </div>
  );
}
