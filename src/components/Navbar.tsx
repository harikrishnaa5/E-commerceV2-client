import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut, Package, LayoutDashboard } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/useAppDispatch";
import { signOut } from "../store/authSlice";
import { toast } from "react-toastify";

export default function Navbar() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { user, isAuthenticated } = useAppSelector((state) => state.auth);
    const { items } = useAppSelector((state) => state.cart);

    const handleLogout = async () => {
        try {
            await dispatch(signOut()).unwrap();
            toast.success("Logged out successfully");
            navigate("/login");
        } catch (error) {
            toast.error("Failed to logout");
        }
    };

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center space-x-2">
                        <Package className="w-8 h-8 text-blue-600" />
                        <span className="text-xl font-bold text-gray-900">ShopHub</span>
                    </Link>

                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                {user?.role === "admin" ? (
                                    <Link
                                        to="/admin/dashboard"
                                        className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors"
                                    >
                                        <LayoutDashboard className="w-5 h-5" />
                                        <span className="hidden sm:inline">Dashboard</span>
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            to="/products"
                                            className="text-gray-700 hover:text-blue-600 transition-colors"
                                        >
                                            Products
                                        </Link>
                                        <Link
                                            to="/cart"
                                            className="relative text-gray-700 hover:text-blue-600 transition-colors"
                                        >
                                            <ShoppingCart className="w-6 h-6" />
                                            {items.length > 0 && (
                                                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                                    {items.length}
                                                </span>
                                            )}
                                        </Link>
                                        <Link
                                            to="/orders"
                                            className="text-gray-700 hover:text-blue-600 transition-colors hidden sm:block"
                                        >
                                            Orders
                                        </Link>
                                    </>
                                )}
                                <Link
                                    to="/profile"
                                    className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors"
                                >
                                    <User className="w-5 h-5" />
                                    <span className="hidden sm:inline">{user?.full_name || "Profile"}</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center space-x-1 text-gray-700 hover:text-red-600 transition-colors"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span className="hidden sm:inline">Logout</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-700 hover:text-blue-600 transition-colors">
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
