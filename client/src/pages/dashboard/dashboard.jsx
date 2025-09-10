import { useEffect, useState } from "react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
    CardIcon,
    CardBadge,
} from "./components/ui/card";
import {
    Apple,
    ShoppingCart,
    Users,
    TrendingUp,
    Package,
    Search,
    Bell,
    Settings,
    BarChart3,
    PieChart,
    Activity,
    Calendar,
    MapPin,
    Star,
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal,
    Filter,
    Download,
    RefreshCw,
    Plus,
} from "lucide-react";
import { ThemeToggle } from "./components/shared/theme-toggel";
import { Typography } from "../../components/ui/typography";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

// Sample data for demonstration
const recentOrders = [
    { id: "#ORD-001", customer: "Ahmed Khan", amount: "₹2,450", status: "completed", time: "2 min ago" },
    { id: "#ORD-002", customer: "Fatima Ali", amount: "₹1,890", status: "pending", time: "5 min ago" },
    { id: "#ORD-003", customer: "Hassan Sheikh", amount: "₹3,200", status: "processing", time: "8 min ago" },
    { id: "#ORD-004", customer: "Aisha Malik", amount: "₹1,650", status: "completed", time: "12 min ago" },
];

const topProducts = [
    { name: "Fresh Tomatoes", sales: "₹45,230", growth: "+12.5%", icon: "��" },
    { name: "Organic Spinach", sales: "₹32,180", growth: "+8.2%", icon: "��" },
    { name: "Premium Apples", sales: "₹28,950", growth: "-2.1%", icon: "��" },
    { name: "Fresh Carrots", sales: "₹24,670", growth: "+15.3%", icon: "🥕" },
];

const Dashboard = () => {
    const [searchQuery, setSearchQuery] = useState("");
    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <Apple className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <Typography variant="h5" className="font-bold">
                                    Mandi Enterprise
                                </Typography>
                                <Typography variant="small" className="text-muted-foreground urdu-text">
                                    سبزی و فروٹ منڈی
                                </Typography>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            {/* Search Bar */}
                            <div className="hidden md:block">
                                <Input
                                    placeholder="Search products, orders..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    leftIcon={<Search className="h-4 w-4" />}
                                    className="w-64"
                                />
                            </div>

                            {/* Action Buttons */}
                            <Button variant="ghost" size="icon">
                                <Bell className="h-5 w-5" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Settings className="h-5 w-5" />
                            </Button>
                            <ThemeToggle />
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content Container */}
            <main className="container mx-auto px-4 py-8 space-y-8">
                {/* Welcome Section */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <Typography variant="h2" className="font-bold mb-2">
                            Dashboard Overview
                        </Typography>
                        <Typography variant="lead" className="text-muted-foreground urdu-text">
                            آپ کے منڈی ڈیش بورڈ میں خوش آمدید
                        </Typography>
                    </div>
                    <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                        <Button variant="outline" leftIcon={<Download className="h-4 w-4" />}>
                            Export
                        </Button>
                        <Button variant="outline" leftIcon={<RefreshCw className="h-4 w-4" />}>
                            Refresh
                        </Button>
                        <Button leftIcon={<Plus className="h-4 w-4" />}>New Order</Button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MarketCard
                        title="Total Sales"
                        titleUrdu="کل فروخت"
                        value="₹45,230"
                        icon={ShoppingCart}
                        trend={12.5}
                    />
                    <MarketCard title="Active Customers" titleUrdu="فعال گاہک" value="1,234" icon={Users} trend={8.2} />
                    <MarketCard title="Products" titleUrdu="مصنوعات" value="156" icon={Package} trend={-2.1} />
                    <MarketCard title="Revenue" titleUrdu="آمدنی" value="₹2.1M" icon={TrendingUp} trend={15.3} />
                </div>

                {/* Main Dashboard Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Orders */}
                    <Card className="lg:col-span-2" variant="elevated" interactive>
                        <CardHeader variant="spacious">
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle variant="gradient" size="lg">
                                        Recent Orders
                                    </CardTitle>
                                    <CardDescription variant="primary">
                                        Latest transactions and order status
                                    </CardDescription>
                                </div>
                                <Button variant="ghost" size="sm">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent variant="spacious">
                            <div className="space-y-4">
                                {recentOrders.map((order) => (
                                    <div
                                        key={order.id}
                                        className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:border-primary/30 transition-all duration-200 hover:shadow-md"
                                    >
                                        <div className="flex items-center space-x-4">
                                            <CardIcon>
                                                <ShoppingCart className="h-5 w-5" />
                                            </CardIcon>
                                            <div>
                                                <Typography variant="body-2" className="font-medium">
                                                    {order.id}
                                                </Typography>
                                                <Typography variant="small" className="text-muted-foreground">
                                                    {order.customer}
                                                </Typography>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <Typography variant="body-2" className="font-medium">
                                                {order.amount}
                                            </Typography>
                                            <div className="flex items-center space-x-2">
                                                <CardBadge
                                                    variant={
                                                        order.status === "completed"
                                                            ? "success"
                                                            : order.status === "pending"
                                                            ? "warning"
                                                            : "info"
                                                    }
                                                >
                                                    {order.status}
                                                </CardBadge>
                                                <Typography variant="small" className="text-muted-foreground">
                                                    {order.time}
                                                </Typography>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter variant="spacious" justify="center">
                            <Button variant="outline" className="w-full">
                                View All Orders
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Top Products */}
                    <Card variant="gradient" interactive>
                        <CardHeader>
                            <CardTitle variant="gradient" size="lg">
                                Top Products
                            </CardTitle>
                            <CardDescription variant="primary">Best performing items this month</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {topProducts.map((product, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between p-3 rounded-lg bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-200"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <div className="text-2xl">{product.icon}</div>
                                            <div>
                                                <Typography variant="body-2" className="font-medium">
                                                    {product.name}
                                                </Typography>
                                                <Typography variant="small" className="text-muted-foreground">
                                                    {product.sales}
                                                </Typography>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            {product.growth.startsWith("+") ? (
                                                <ArrowUpRight className="h-4 w-4 text-green-600" />
                                            ) : (
                                                <ArrowDownRight className="h-4 w-4 text-red-600" />
                                            )}
                                            <Typography
                                                variant="small"
                                                className={`font-medium ${
                                                    product.growth.startsWith("+") ? "text-green-600" : "text-red-600"
                                                }`}
                                            >
                                                {product.growth}
                                            </Typography>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Analytics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card variant="glass" interactive>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle variant="gradient">Sales Analytics</CardTitle>
                                <CardDescription variant="primary">Monthly performance</CardDescription>
                            </div>
                            <CardIcon>
                                <BarChart3 className="h-5 w-5" />
                            </CardIcon>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Typography variant="small" className="text-muted-foreground">
                                        This Month
                                    </Typography>
                                    <Typography variant="body-2" className="font-medium">
                                        ₹45,230
                                    </Typography>
                                </div>
                                <div className="flex items-center justify-between">
                                    <Typography variant="small" className="text-muted-foreground">
                                        Last Month
                                    </Typography>
                                    <Typography variant="body-2" className="font-medium">
                                        ₹38,950
                                    </Typography>
                                </div>
                                <div className="w-full bg-muted/30 rounded-full h-3 overflow-hidden">
                                    <div
                                        className="bg-gradient-to-r from-primary to-primary/70 h-3 rounded-full transition-all duration-1000 ease-out"
                                        style={{ width: "75%" }}
                                    ></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card variant="elevated" interactive>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle variant="gradient">Customer Growth</CardTitle>
                                <CardDescription variant="primary">New registrations</CardDescription>
                            </div>
                            <CardIcon>
                                <Users className="h-5 w-5" />
                            </CardIcon>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Typography variant="small" className="text-muted-foreground">
                                        New This Week
                                    </Typography>
                                    <Typography variant="body-2" className="font-medium">
                                        24
                                    </Typography>
                                </div>
                                <div className="flex items-center justify-between">
                                    <Typography variant="small" className="text-muted-foreground">
                                        Total Active
                                    </Typography>
                                    <Typography variant="body-2" className="font-medium">
                                        1,234
                                    </Typography>
                                </div>
                                <div className="w-full bg-muted/30 rounded-full h-3 overflow-hidden">
                                    <div
                                        className="bg-gradient-to-r from-green-500 to-green-400 h-3 rounded-full transition-all duration-1000 ease-out"
                                        style={{ width: "60%" }}
                                    ></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card variant="outline" interactive>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle variant="gradient">Inventory Status</CardTitle>
                                <CardDescription variant="primary">Stock levels</CardDescription>
                            </div>
                            <CardIcon>
                                <Package className="h-5 w-5" />
                            </CardIcon>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Typography variant="small" className="text-muted-foreground">
                                        In Stock
                                    </Typography>
                                    <Typography variant="body-2" className="font-medium">
                                        142
                                    </Typography>
                                </div>
                                <div className="flex items-center justify-between">
                                    <Typography variant="small" className="text-muted-foreground">
                                        Low Stock
                                    </Typography>
                                    <Typography variant="body-2" className="font-medium">
                                        14
                                    </Typography>
                                </div>
                                <div className="w-full bg-muted/30 rounded-full h-3 overflow-hidden">
                                    <div
                                        className="bg-gradient-to-r from-yellow-500 to-orange-400 h-3 rounded-full transition-all duration-1000 ease-out"
                                        style={{ width: "85%" }}
                                    ></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle variant="gradient" size="lg">
                            Quick Actions
                        </CardTitle>
                        <CardDescription variant="primary">Common tasks and shortcuts</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            <Button
                                variant="outline"
                                className="h-20 flex-col space-y-2 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                            >
                                <ShoppingCart className="h-6 w-6" />
                                <Typography variant="small">New Order</Typography>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-20 flex-col space-y-2 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                            >
                                <Package className="h-6 w-6" />
                                <Typography variant="small">Add Product</Typography>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-20 flex-col space-y-2 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                            >
                                <Users className="h-6 w-6" />
                                <Typography variant="small">Add Customer</Typography>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-20 flex-col space-y-2 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                            >
                                <BarChart3 className="h-6 w-6" />
                                <Typography variant="small">View Reports</Typography>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-20 flex-col space-y-2 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                            >
                                <Settings className="h-6 w-6" />
                                <Typography variant="small">Settings</Typography>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-20 flex-col space-y-2 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                            >
                                <Calendar className="h-6 w-6" />
                                <Typography variant="small">Schedule</Typography>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
};

export default Dashboard;
