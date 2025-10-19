import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { addToCart } from "../store/cartSlice";
import { toast } from "react-toastify";

interface Product {
    _id: string;
    name: string;
    category: string;
    price: number;
    stock_quantity: number;
    image?: string;
}

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const dispatch = useAppDispatch();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        if (product.stock_quantity > 0) {
            dispatch(addToCart(product));
            toast.success("Added to cart");
        } else {
            toast.error("Product out of stock");
        }
    };

    return (
        <Link
            to={`/products/${product._id}`}
            className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
        >
            <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                    src={
                        product.image ||
                        "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600"
                    }
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-2 capitalize">{product.category}</p>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
                        <p className="text-xs text-gray-500">
                            {product.stock_quantity > 0 ? `${product.stock_quantity} in stock` : "Out of stock"}
                        </p>
                    </div>
                    <button
                        onClick={handleAddToCart}
                        disabled={product.stock_quantity === 0}
                        className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </Link>
    );
}
