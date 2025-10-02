import SearchBar from '../SearchBar';
import { useState } from 'react';

export default function SearchBarExample() {
  const [value, setValue] = useState('');

  return (
    <div className="p-4 flex justify-center">
      <SearchBar
        value={value}
        onChange={setValue}
        onSearch={(val) => console.log('Search for:', val)}
      />
    </div>
  );
}
