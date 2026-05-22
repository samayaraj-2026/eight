"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function OrderHistory() {
    const { data: session } = useSession();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/order")
            .then((res) => res.json())
            .then((data) => {
                setOrders(data);
                setLoading(false);
            });
    }, []);

    const cancelOrder = async (id: string) => {
        await fetch(`/api/order?id=${id}`, { method: "DELETE" });
        setOrders(orders.filter((o: any) => o.id !== id));
    };

    if (loading) return <p className="p-10 text-center text-gray-500">Loading orders...</p>;

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Order History</h1>
            <p className="font-semibold mb-6 bg-orange-100 w-[100px] px-1 rounded-md">{session?.user?.name}</p>

            {orders.length === 0 ? (
                <div className="bg-white p-8 rounded-xl border text-center">
                    <p className="text-gray-500">No orders found.</p>
                    <Link href="/product" className="text-indigo-600 font-medium">Start Shopping</Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order: any) => (
                        <div key={order.id} className="bg-white p-5 rounded-xl border shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <div>
                                    <p className="text-xs text-gray-400 uppercase">Order ID: {order.id}</p>
                                    <p className="text-sm font-semibold">{new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                                    {order.status}
                                </span>
                            </div>

                            <div className="divide-y">
                                {order.items.map((item: any) => (
                                    <div key={item.id} className="py-2 flex justify-between text-sm">
                                        <img src={item.thumbnail} alt="" width={80} className="bg-gray-100 rounded-xl" />
                                        <span>{item.title} (x{item.quantity})</span>
                                        <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 pt-4 border-t flex justify-between items-center">
                                <p className="text-lg font-bold text-gray-900">Total: ${order.total.toFixed(2)}</p>
                                <button
                                    onClick={() => cancelOrder(order.id)}
                                    className="text-red-500 text-xs hover:underline"
                                >
                                    Cancel Order
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>



    );
}
