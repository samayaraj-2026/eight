'use client';

import ProductCard from '../components/ProductCard';
import { useState, useEffect, useMemo } from 'react';
import { Product } from '@/types';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import Pagination from '../components/Pagination';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

export async function getProducts(): Promise<Product[]> {
    try {
        const response = await fetch('/api/product');
        const data = await response.json() as { products: Product[] };
        return data.products;
    } catch (error) {
        console.error('Failed to fetch products:', error);
        return [];
    }
}

export default function ProductList(): React.ReactElement {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    
    const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || "all");
    const [maxprice, setMaxprice] = useState<number>(Number(searchParams.get('price')) || 3000);
    const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
    const [currentPage, setCurrentPage] = useState<number>(Number(searchParams.get('page')) || 1);
    const [itemsPerPage] = useState<number>(8);

    useEffect(() => {
        const params = new URLSearchParams();
        if (selectedCategory !== "all") params.set('category', selectedCategory);
        if (maxprice !== 3000) params.set('price', maxprice.toString());
        if (searchQuery) params.set('search', searchQuery);
        if (currentPage !== 1) params.set('page', currentPage.toString());

        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }, [selectedCategory, maxprice, searchQuery, currentPage, pathname, router]);

    useEffect(() => {
        getProducts().then((data) => {
            setProducts(data);
            const uniqueCategories = Array.from(new Set(data.map((p) => p.category)));
            setCategories(uniqueCategories);
            setLoading(false);
        });
    }, []);

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const query = searchQuery.toLowerCase();
            const matchesSearch = product.title?.toLowerCase().includes(query) || product.brand?.toLowerCase().includes(query);
            const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
            const matchesPrice = product.price <= maxprice;
            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [products, searchQuery, selectedCategory, maxprice]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedCategory, maxprice]);

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return filteredProducts.slice(startIndex, endIndex);
    }, [filteredProducts, currentPage, itemsPerPage]);
  
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-64 py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
                <p className="ml-4 text-lg font-medium text-gray-600">Loading Products…</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-center font-bold text-2xl sm:text-3xl mb-8 text-gray-900">
                Our Products
            </h1>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <Filter 
                categories={categories} 
                value={maxprice} 
                setCategories={setSelectedCategory} 
                setMaxprice={setMaxprice} 
            />

            {filteredProducts.length === 0 && (
                <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-4">
                    <p className="text-gray-500 text-lg md:text-xl font-medium mb-4">
                        Product Not Found...
                    </p>
                    <img src='/no-found.jpg' alt="No results found" className="w-full rounded-full max-w-xs md:max-w-sm lg:max-w-md h-auto object-contain" />
                </div>
            )}

            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {filteredProducts.length > itemsPerPage && (
                <div className="mt-8">
                    <Pagination 
                        totalItems={filteredProducts.length} 
                        itemsPerPage={itemsPerPage} 
                        currentPage={currentPage} 
                        setCurrentPage={setCurrentPage} 
                    />
                </div>
            )}
        </div>
    );
}
