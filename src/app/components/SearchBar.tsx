import { Search } from 'lucide-react'; 
import React from 'react';

interface searchProps{
    value: string,
    onChange:(query:string)=>void
}

const SearchBar:React.FC<searchProps> = ({value, onChange}) => {
  return (
    <div className="flex items-center justify-center min-h-[100px] w-full px-4">
      <div className="relative w-full max-w-md">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-5 h-5 text-gray-400" />
        </div>

        <input
          type="text"
          className="block w-full p-4 pl-10 text-sm text-gray-900 border border-gray-200 rounded-2xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200 shadow-sm hover:shadow-md"
          placeholder="Search Products..."
          value={value}
          onChange ={(e)=>onChange(e.target.value)}
          required
        />
      </div>
    </div>
  );
};

export default SearchBar;
