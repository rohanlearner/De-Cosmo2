import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import {
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  ArrowRight,
  Clock,
} from "lucide-react";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") redirect("/");

  const [userCount, productCount, orderCount, revenue, recentOrders, pendingUsers] =
    await Promise.all([
      prisma.user.count(),
      prisma.product.count(),
      prisma.order.count(),
      prisma.order.aggregate({ _sum: { total: true }, where: { status: "DELIVERED" } }),
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, businessName: true } } },
      }),
      prisma.user.count({ where: { isVerified: false, role: "PROFESSIONAL" } }),
    ]);

  const stats = [
    {
      title: "Total Revenue",
      value: formatPrice(revenue._sum.total ?? 0),
      icon: DollarSign,
      color: "bg-green-50 text-green-600",
      change: "+12%",
    },
    {
      title: "Total Orders",
      value: orderCount.toString(),
      icon: ShoppingCart,
      color: "bg-blue-50 text-blue-600",
      change: "+8%",
    },
    {
      title: "Products",
      value: productCount.toString(),
      icon: Package,
      color: "bg-purple-50 text-purple-600",
      change: "+3",
    },
    {
      title: "Professionals",
      value: userCount.toString(),
      icon: Users,
      color: "bg-rose-50 text-rose-600",
      change: `${pendingUsers} pending`,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-500 mt-0.5">D Cosmo B2P Platform</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/products"
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-rose-500 to-pink-600 rounded-lg hover:opacity-90"
            >
              Manage Products
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map(({ title, value, icon: Icon, color, change }) => (
            <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                <Icon size={22} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{title}</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp size={12} className="text-green-500" />
                <span className="text-xs text-green-600 font-medium">{change}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent orders */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
                <h2 className="font-semibold text-gray-900">Recent Orders</h2>
                <Link href="/admin/orders" className="text-sm text-rose-500 flex items-center gap-1 hover:gap-2 transition-all">
                  View all <ArrowRight size={14} />
                </Link>
              </div>
              <div className="divide-y divide-gray-50">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {order.user.businessName ?? order.user.name ?? "Unknown"}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-rose-600">{formatPrice(order.total)}</p>
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="space-y-4">
            {pendingUsers > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Clock size={16} className="text-amber-600" />
                  <h3 className="font-semibold text-amber-800">Pending Verifications</h3>
                </div>
                <p className="text-2xl font-bold text-amber-900">{pendingUsers}</p>
                <p className="text-sm text-amber-700 mt-1">professionals awaiting verification</p>
                <Link
                  href="/admin/users"
                  className="inline-flex items-center gap-1 mt-4 text-sm text-amber-800 font-medium hover:underline"
                >
                  Review applications <ArrowRight size={14} />
                </Link>
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                {[
                  { href: "/admin/products/new", label: "Add New Product" },
                  { href: "/admin/orders", label: "Manage Orders" },
                  { href: "/admin/users", label: "Manage Users" },
                ].map((a) => (
                  <Link
                    key={a.href}
                    href={a.href}
                    className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-rose-50 transition-colors group"
                  >
                    <span className="text-sm text-gray-700 group-hover:text-rose-600">{a.label}</span>
                    <ArrowRight size={14} className="text-gray-400 group-hover:text-rose-500" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
