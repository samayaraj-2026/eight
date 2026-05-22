'use client'
import { useSearchParams } from "next/navigation";

interface FilterProps {
    value: number;
    categories: string[];
    setCategories: (query: string) => void;
    setMaxprice: (query: number) => void;
}

export default function Filter({
    value,
    categories,
    setCategories,
    setMaxprice
}: FilterProps) {
    const searchParams =  useSearchParams();

    return (
        <div className="flex flex-wrap items-center gap-6 mb-10">
            <div className="relative inline-block w-64">
                <select
                    value={searchParams.get('category') || 'all'}
                    onChange={(e) => setCategories(e.target.value)}
                    className="block w-full px-4 py-3 pr-10 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out appearance-none cursor-pointer"
                >
                    <option value="all">All Categories</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex items-center gap-4">
                <input
                    type="range"
                    min="0"
                    max="3000"
                    value={value}
                    onChange={(e) => setMaxprice(Number(e.target.value))}
                    className="w-48 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <span className="text-sm font-medium text-gray-700 min-w-24">
                    Max Price: ${value}
                </span>
            </div>
        </div>

    );
}
