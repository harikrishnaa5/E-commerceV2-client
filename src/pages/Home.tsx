import { Link } from "react-router-dom";
import { ShoppingBag, Truck, Shield, CreditCard } from "lucide-react";

export default function Home() {
    const features = [
        {
            icon: ShoppingBag,
            title: "Wide Selection",
            description: "Browse thousands of products across multiple categories",
        },
        {
            icon: Truck,
            title: "Free Shipping",
            description: "Enjoy free shipping on all orders with fast delivery",
        },
        {
            icon: Shield,
            title: "Secure Checkout",
            description: "Your payment information is safe and secure",
        },
        {
            icon: CreditCard,
            title: "Easy Returns",
            description: "Hassle-free returns within 30 days of purchase",
        },
    ];

    return (
        <div className="min-h-screen">
            <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">Welcome to ShopHub</h1>
                        <p className="text-xl md:text-2xl mb-8 text-blue-100">
                            Your one-stop destination for quality products
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/products"
                                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-lg"
                            >
                                Shop Now
                            </Link>
                            <Link
                                to="/register"
                                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-lg"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Us</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                                    <feature.icon className="w-8 h-8 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Shopping?</h2>
                    <p className="text-xl text-gray-600 mb-8">Join thousands of satisfied customers today</p>
                    <Link
                        to="/products"
                        className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-lg"
                    >
                        Browse Products
                    </Link>
                </div>
            </section>
        </div>
    );
}
