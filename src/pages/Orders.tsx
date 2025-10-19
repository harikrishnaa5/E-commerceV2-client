import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/useAppDispatch";
import { fetchUserOrders } from "../store/ordersSlice";
import Loader from "../components/Loader";
import { Package } from "lucide-react";

export default function Orders() {
    const dispatch = useAppDispatch();
    const { user } = useAppSelector((state) => state.auth);
    const { orders, loading } = useAppSelector((state) => state.orders);

    useEffect(() => {
        if (user) {
            dispatch(fetchUserOrders(user.id));
        }
    }, [dispatch, user]);

    if (loading) return <Loader />;

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending":
                return "bg-yellow-100 text-yellow-800";
            case "shipped":
                return "bg-blue-100 text-blue-800";
            case "delivered":
                return "bg-green-100 text-green-800";
            case "cancelled":
                return "bg-red-100 text-red-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                        <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg">No orders yet</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Order ID: {order.id.slice(0, 8)}</p>
                                        <p className="text-sm text-gray-500">
                                            Date: {new Date(order.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-medium uppercase ${getStatusColor(
                                            order.status
                                        )}`}
                                    >
                                        {order.status}
                                    </span>
                                </div>

                                <div className="border-t border-b border-gray-200 py-4 mb-4">
                                    <div className="space-y-3">
                                        {order.order_items.map((item) => (
                                            <div key={item.id} className="flex items-center justify-between">
                                                <div className="flex items-center space-x-4">
                                                    <img
                                                        src={
                                                            item.products.image_url ||
                                                            "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600"
                                                        }
                                                        alt={item.products.name}
                                                        className="w-16 h-16 object-cover rounded-lg"
                                                    />
                                                    <div>
                                                        <p className="font-medium text-gray-900">{item.products.name}</p>
                                                        <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                                                    </div>
                                                </div>
                                                <p className="font-semibold text-gray-900">
                                                    ${(item.price_at_purchase * item.quantity).toFixed(2)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-sm text-gray-600">Shipping Address:</p>
                                        <p className="text-gray-900">{order.shipping_address}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600">Total Amount:</p>
                                        <p className="text-2xl font-bold text-gray-900">${order.total_amount.toFixed(2)}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
