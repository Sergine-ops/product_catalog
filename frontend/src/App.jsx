import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

function Navbar() {
	return (
		<nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-10">
			<div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
				<div className="text-xl font-semibold">Product Catalog</div>
			</div>
		</nav>
	);
}

function SearchBar({ query, onChange }) {
	return (
		<div className="flex-1">
			<input
				type="text"
				value={query}
				onChange={(e) => onChange(e.target.value)}
				placeholder="Search products..."
				className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
			/>
		</div>
	);
}

function FilterPanel({ category, setCategory, maxPrice, setMaxPrice, categories, onClear }) {
	return (
		<div className="flex flex-wrap gap-3 items-center">
			<select
				value={category}
				onChange={(e) => setCategory(e.target.value)}
				className="px-3 py-2 border rounded-md bg-white"
			>
				<option value="">All Categories</option>
				{categories.map((c) => (
					<option key={c} value={c}>
						{c}
					</option>
				))}
			</select>
			<div className="flex items-center gap-2">
				<label className="text-sm text-gray-600">Max Price</label>
				<input
					type="number"
					min={0}
					step={1}
					value={maxPrice}
					onChange={(e) => setMaxPrice(e.target.value)}
					className="w-28 px-3 py-2 border rounded-md"
				/>
			</div>
			<button onClick={onClear} className="px-3 py-2 text-sm border rounded-md hover:bg-gray-50">
				Clear
			</button>
		</div>
	);
}

function ProductCard({ product }) {
	return (
		<div className="border rounded-lg overflow-hidden bg-white hover:shadow-md transition">
			{product.image ? (
				<img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
			) : (
				<div className="w-full h-40 bg-gray-100" />
			)}
			<div className="p-4">
				<h3 className="font-semibold text-gray-800 line-clamp-2 min-h-[3rem]">{product.name}</h3>
				<div className="mt-2 flex items-center justify-between">
					<span className="text-blue-600 font-bold">${product.price.toFixed(2)}</span>
					<span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{product.category}</span>
				</div>
			</div>
		</div>
	);
}

function ProductGrid({ products, isLoading }) {
	if (isLoading) {
		return <div className="text-center text-gray-600">Loading products...</div>;
	}
	if (!products.length) {
		return <div className="text-center text-gray-600">No products found.</div>;
	}
	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
			{products.map((p) => (
				<ProductCard key={p._id} product={p} />
			))}
		</div>
	);
}

function App() {
	const [query, setQuery] = useState('');
	const [category, setCategory] = useState('');
	const [maxPrice, setMaxPrice] = useState('');
	const [products, setProducts] = useState([]);
	const [isLoading, setIsLoading] = useState(false);

	const categories = useMemo(() => ['Electronics', 'Clothing', 'Accessories'], []);

	useEffect(() => {
		let cancelTokenSource = axios.CancelToken.source();
		async function fetchProducts() {
			setIsLoading(true);
			try {
				const params = {};
				if (query) params.q = query;
				if (category) params.category = category;
				if (maxPrice) params.maxPrice = maxPrice;
				const res = await axios.get(`${API_BASE_URL}/api/products`, {
					params,
					cancelToken: cancelTokenSource.token,
				});
				setProducts(res.data);
			} catch (err) {
				if (!axios.isCancel(err)) {
					console.error(err);
				}
			} finally {
				setIsLoading(false);
			}
		}
		fetchProducts();
		return () => cancelTokenSource.cancel();
	}, [query, category, maxPrice]);

	return (
		<div className="min-h-screen bg-gray-50">
			<Navbar />
			<main className="max-w-6xl mx-auto px-4 py-6">
				<div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-6">
					<SearchBar query={query} onChange={setQuery} />
					<FilterPanel
						category={category}
						setCategory={setCategory}
						maxPrice={maxPrice}
						setMaxPrice={setMaxPrice}
						categories={categories}
						onClear={() => {
							setQuery('');
							setCategory('');
							setMaxPrice('');
						}}
					/>
				</div>
				<ProductGrid products={products} isLoading={isLoading} />
			</main>
		</div>
	);
}

export default App;
