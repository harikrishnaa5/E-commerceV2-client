import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/useAppDispatch";
import { fetchProductById } from "../store/productsSlice";
import { addToCart } from "../store/cartSlice";
import Loader from "../components/Loader";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { selectedProduct, loading } = useAppSelector((state) => state.products);

    useEffect(() => {
        if (id) {
            dispatch(fetchProductById(id));
        }
    }, [id, dispatch]);

    const handleAddToCart = () => {
        if (selectedProduct) {
            if (selectedProduct.stock_quantity > 0) {
                dispatch(addToCart(selectedProduct));
                toast.success("Added to cart");
            } else {
                toast.error("Product out of stock");
            }
        }
    };

    if (loading) return <Loader />;

    if (!selectedProduct) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-500 text-lg mb-4">Product not found</p>
                    <button onClick={() => navigate("/products")} className="text-blue-600 hover:underline">
                        Back to Products
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <button
                    onClick={() => navigate("/products")}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span>Back to Products</span>
                </button>

                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="grid md:grid-cols-2 gap-8 p-8">
                        <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                            <img
                                src={
                                    selectedProduct.image_url ||
                                    "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600"
                                }
                                alt={selectedProduct.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="flex flex-col">
                            <span className="text-sm text-gray-500 uppercase tracking-wide mb-2">
                                {selectedProduct.category}
                            </span>
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">{selectedProduct.name}</h1>
                            <p className="text-4xl font-bold text-blue-600 mb-6">${selectedProduct.price.toFixed(2)}</p>

                            <div className="mb-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    {selectedProduct.description || "No description available."}
                                </p>
                            </div>

                            <div className="mb-6">
                                <p className="text-sm text-gray-600">
                                    <span className="font-medium">Availability:</span>{" "}
                                    {selectedProduct.stock_quantity > 0 ? (
                                        <span className="text-green-600">{selectedProduct.stock_quantity} in stock</span>
                                    ) : (
                                        <span className="text-red-600">Out of stock</span>
                                    )}
                                </p>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={selectedProduct.stock_quantity === 0}
                                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                <span>Add to Cart</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
