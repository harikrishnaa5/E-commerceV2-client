import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/useAppDispatch";
import { createOrder } from "../store/ordersSlice";
import { clearCart } from "../store/cartSlice";
import { toast } from "react-toastify";
import { CreditCard } from "lucide-react";

export default function Checkout() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { user } = useAppSelector((state) => state.auth);
    const { items, total } = useAppSelector((state) => state.cart);
    const [loading, setLoading] = useState(false);
    const [shippingAddress, setShippingAddress] = useState(user?.address || "");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please login to continue");
            navigate("/login");
            return;
        }

        if (items.length === 0) {
            toast.error("Your cart is empty");
            navigate("/cart");
            return;
        }

        setLoading(true);

        try {
            const orderItems = items.map((item) => ({
                product_id: item.product.id,
                quantity: item.quantity,
                price_at_purchase: item.product.price,
            }));

            await dispatch(
                createOrder({
                    userId: user.id,
                    items: orderItems,
                    totalAmount: total,
                    shippingAddress,
                })
            ).unwrap();

            dispatch(clearCart());
            toast.success("Order placed successfully!");
            navigate("/orders");
        } catch (error) {
            toast.error("Failed to place order");
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        navigate("/cart");
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

                <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Shipping Information</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            value={user?.full_name || ""}
                                            readOnly
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                        <input
                                            type="email"
                                            value={user?.email || ""}
                                            readOnly
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Shipping Address
                                        </label>
                                        <textarea
                                            required
                                            value={shippingAddress}
                                            onChange={(e) => setShippingAddress(e.target.value)}
                                            rows={3}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                                            placeholder="Enter your full shipping address"
                                        />
                                    </div>
                                </div>
                            </form>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Method</h2>
                            <div className="flex items-center space-x-3 p-4 border border-gray-300 rounded-lg">
                                <CreditCard className="w-6 h-6 text-gray-600" />
                                <span className="text-gray-700">Cash on Delivery</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>

                            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                                {items.map((item) => (
                                    <div key={item.product.id} className="flex justify-between text-sm">
                                        <span className="text-gray-600">
                                            {item.product.name} x {item.quantity}
                                        </span>
                                        <span className="text-gray-900 font-medium">
                                            ${(item.product.price * item.quantity).toFixed(2)}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t pt-4 space-y-3 mb-6">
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
                                onClick={handleSubmit}
                                disabled={loading || !shippingAddress}
                                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {loading ? "Placing Order..." : "Place Order"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
