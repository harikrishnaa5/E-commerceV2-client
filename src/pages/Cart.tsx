import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/useAppDispatch";
import { removeFromCart, updateQuantity } from "../store/cartSlice";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";

export default function Cart() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { items, total } = useAppSelector((state) => state.cart);

    const handleUpdateQuantity = (productId: string, quantity: number) => {
        dispatch(updateQuantity({ productId, quantity }));
    };

    const handleRemove = (productId: string) => {
        dispatch(removeFromCart(productId));
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
                    <p className="text-gray-600 mb-6">Add some products to get started</p>
                    <button
                        onClick={() => navigate("/products")}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Browse Products
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => (
                            <div
                                key={item.product.id}
                                className="bg-white rounded-lg shadow-sm p-6 flex items-center space-x-4"
                            >
                                <img
                                    src={
                                        item.product.image_url ||
                                        "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600"
                                    }
                                    alt={item.product.name}
                                    className="w-24 h-24 object-cover rounded-lg"
                                />

                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold text-gray-900">{item.product.name}</h3>
                                    <p className="text-gray-500 text-sm capitalize">{item.product.category}</p>
                                    <p className="text-blue-600 font-semibold mt-1">${item.product.price.toFixed(2)}</p>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <button
                                        onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                                        className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        <Minus className="w-5 h-5 text-gray-600" />
                                    </button>
                                    <span className="text-lg font-medium w-8 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                                        disabled={item.quantity >= item.product.stock_quantity}
                                        className="p-1 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <Plus className="w-5 h-5 text-gray-600" />
                                    </button>
                                </div>

                                <button
                                    onClick={() => handleRemove(item.product.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="border-t pt-3">
                                    <div className="flex justify-between text-lg font-semibold text-gray-900">
                                        <span>Total</span>
                                        <span>${total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate("/checkout")}
                                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                            >
                                Proceed to Checkout
                            </button>

                            <button
                                onClick={() => navigate("/products")}
                                className="w-full mt-3 border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
