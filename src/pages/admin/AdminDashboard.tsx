import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useAppDispatch";
import { fetchProducts } from "../../store/productsSlice";
import { fetchAllOrders } from "../../store/ordersSlice";
import AdminSidebar from "../../components/AdminSidebar";
import Loader from "../../components/Loader";
import { Package, ShoppingBag, DollarSign, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
    const dispatch = useAppDispatch();
    const { products, loading: productsLoading } = useAppSelector((state) => state.products);
    const { orders, loading: ordersLoading } = useAppSelector((state) => state.orders);

    useEffect(() => {
        dispatch(fetchProducts());
        dispatch(fetchAllOrders());
    }, [dispatch]);

    if (productsLoading || ordersLoading) return <Loader />;

    const totalRevenue = orders.reduce((sum, order) => sum + Number(order.total_amount), 0);
    const pendingOrders = orders.filter((o) => o.status === "pending").length;

    const stats = [
        {
            label: "Total Products",
            value: products.length,
            icon: Package,
            color: "bg-blue-500",
        },
        {
            label: "Total Orders",
            value: orders.length,
            icon: ShoppingBag,
            color: "bg-green-500",
        },
        {
            label: "Total Revenue",
            value: `$${totalRevenue.toFixed(2)}`,
            icon: DollarSign,
            color: "bg-yellow-500",
        },
        {
            label: "Pending Orders",
            value: pendingOrders,
            icon: TrendingUp,
            color: "bg-red-500",
        },
    ];

    return (
        <div className="flex bg-gray-50 min-h-[calc(100vh-4rem)]">
            <AdminSidebar />
            <div className="flex-1 p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat) => (
                        <div key={stat.label} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                </div>
                                <div className={`${stat.color} p-3 rounded-lg`}>
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Orders</h2>
                        <div className="space-y-3">
                            {orders.slice(0, 5).map((order) => (
                                <div
                                    key={order.id}
                                    className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                                >
                                    <div>
                                        <p className="font-medium text-gray-900">{order.profiles.full_name}</p>
                                        <p className="text-sm text-gray-500">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-gray-900">${order.total_amount.toFixed(2)}</p>
                                        <p className="text-xs text-gray-500 capitalize">{order.status}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Low Stock Products</h2>
                        <div className="space-y-3">
                            {products
                                .filter((p) => p.stock_quantity < 10)
                                .slice(0, 5)
                                .map((product) => (
                                    <div
                                        key={product.id}
                                        className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <img
                                                src={
                                                    product.image_url ||
                                                    "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600"
                                                }
                                                alt={product.name}
                                                className="w-10 h-10 object-cover rounded-lg"
                                            />
                                            <div>
                                                <p className="font-medium text-gray-900">{product.name}</p>
                                                <p className="text-sm text-gray-500 capitalize">{product.category}</p>
                                            </div>
                                        </div>
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                product.stock_quantity === 0
                                                    ? "bg-red-100 text-red-800"
                                                    : "bg-yellow-100 text-yellow-800"
                                            }`}
                                        >
                                            {product.stock_quantity} left
                                        </span>
                                    </div>
                                ))}
                            {products.filter((p) => p.stock_quantity < 10).length === 0 && (
                                <p className="text-gray-500 text-center py-4">All products are well stocked</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
