import { Fragment, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useAppDispatch";
import { fetchAllOrders, updateOrderStatus } from "../../store/ordersSlice";
import AdminSidebar from "../../components/AdminSidebar";
import Loader from "../../components/Loader";
import { toast } from "react-toastify";

export default function AdminOrders() {
    const dispatch = useAppDispatch();
    const { orders, loading } = useAppSelector((state) => state.orders);
    const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

    useEffect(() => {
        dispatch(fetchAllOrders());
    }, [dispatch]);

    const handleStatusChange = async (orderId: string, status: string) => {
        try {
            await dispatch(updateOrderStatus({ orderId, status })).unwrap();
            toast.success("Order status updated");
        } catch (error) {
            toast.error("Failed to update status");
        }
    };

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

    if (loading) return <Loader />;

    return (
        <div className="flex bg-gray-50 min-h-[calc(100vh-4rem)]">
            <AdminSidebar />
            <div className="flex-1 p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Orders Management</h1>

                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Order ID</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Customer</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Date</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Total</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Status</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {orders.map((order) => (
                                <Fragment key={order._id}>
                                    <tr
                                        className="hover:bg-gray-50 cursor-pointer"
                                        onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                                    >
                                        <td className="px-6 py-4 text-sm text-gray-900 font-mono">
                                            {order._id.slice(0, 8)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-medium text-gray-900">{order.user.full_name}</p>
                                                <p className="text-sm text-gray-500">{order.user.email}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-gray-900 font-semibold">
                                            ${order.total_amount.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium uppercase ${getStatusColor(
                                                    order.status
                                                )}`}
                                            >
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={order.status}
                                                onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                                onClick={(e) => e.stopPropagation()}
                                                className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="shipped">Shipped</option>
                                                <option value="delivered">Delivered</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                    </tr>
                                    {expandedOrder === order._id && (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-4 bg-gray-50">
                                                <div className="space-y-4">
                                                    <div>
                                                        <h3 className="font-semibold text-gray-900 mb-2">Order Items</h3>
                                                        <div className="space-y-2">
                                                            {order.order_items.map((item) => (
                                                                <div
                                                                    key={item._id}
                                                                    className="flex items-center justify-between bg-white p-3 rounded-lg"
                                                                >
                                                                    <div className="flex items-center space-x-3">
                                                                        <img
                                                                            src={
                                                                                item.product.image ||
                                                                                "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600"
                                                                            }
                                                                            alt={item.product.name}
                                                                            className="w-12 h-12 object-cover rounded-lg"
                                                                        />
                                                                        <div>
                                                                            <p className="font-medium text-gray-900">
                                                                                {item.product.name}
                                                                            </p>
                                                                            <p className="text-sm text-gray-500">
                                                                                Quantity: {item.quantity}
                                                                            </p>
                                                                        </div>
                                                                    </div>
                                                                    <p className="font-semibold text-gray-900">
                                                                        $
                                                                        {(item.price_at_purchase * item.quantity).toFixed(
                                                                            2
                                                                        )}
                                                                    </p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h3 className="font-semibold text-gray-900 mb-2">
                                                            Shipping Address
                                                        </h3>
                                                        <p className="text-gray-700">{order.shipping_address}</p>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </Fragment>
                            ))}
                        </tbody>
                    </table>

                    {orders.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-500">No orders found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
