"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Building2, 
  Menu, 
  Home, 
  Users, 
  Package, 
  ShoppingCart, 
  CreditCard, 
  BarChart3, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  TrendingUp,
  Shield,
  FileText,
  Globe,
  Car,
  UserCheck,
  Store,
  Calculator,
  Tag,
  Archive,
  Eye,
  Camera,
  Cpu,
  HelpCircle,
  Star,
  ChevronDown,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    title: "Dashboard",
    items: [
      { name: "Overview", href: "/dashboard", icon: Home },
      { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    ],
  },
  {
    title: "User Management",
    items: [
      { name: "All Users", href: "/dashboard/users", icon: Users },
      { name: "Roles & Permissions", href: "/dashboard/users/roles", icon: Shield },
      { name: "User Assignments", href: "/dashboard/users/assignments", icon: UserCheck },
    ],
  },
  {
    title: "Market Operations",
    items: [
      { name: "Markets", href: "/dashboard/markets", icon: Building2 },
      { name: "Shops", href: "/dashboard/markets/shops", icon: Store },
      { name: "Vendors", href: "/dashboard/markets/vendors", icon: Users },
      { name: "Business Centers", href: "/dashboard/business-centers", icon: Building2 },
    ],
  },
  {
    title: "Inventory Management",
    items: [
      { name: "Products", href: "/dashboard/inventory/products", icon: Package },
      { name: "Stock Entries", href: "/dashboard/inventory/stock", icon: Archive },
      { name: "Suppliers", href: "/dashboard/inventory/suppliers", icon: Users },
      { name: "Warehouses", href: "/dashboard/inventory/warehouses", icon: Building2 },
      { name: "Categories", href: "/dashboard/inventory/categories", icon: Tag },
    ],
  },
  {
    title: "Gate Management",
    items: [
      { name: "Gate Entries", href: "/dashboard/gates/entries", icon: Eye },
      { name: "Tokens", href: "/dashboard/gates/tokens", icon: Shield },
      { name: "Vehicles", href: "/dashboard/gates/vehicles", icon: Car },
    ],
  },
  {
    title: "Financial Management",
    items: [
      { name: "Revenue", href: "/dashboard/finance/revenue", icon: TrendingUp },
      { name: "VAT Management", href: "/dashboard/finance/vat", icon: Calculator },
      { name: "Rent Payments", href: "/dashboard/finance/rent", icon: CreditCard },
      { name: "Payment Methods", href: "/dashboard/finance/payments", icon: CreditCard },
    ],
  },
  {
    title: "Sales & POS",
    items: [
      { name: "Point of Sale", href: "/dashboard/pos", icon: ShoppingCart },
      { name: "Sales", href: "/dashboard/pos/sales", icon: TrendingUp },
      { name: "Invoices", href: "/dashboard/pos/invoices", icon: FileText },
      { name: "Orders", href: "/dashboard/pos/orders", icon: Package },
    ],
  },
  {
    title: "Customer Management",
    items: [
      { name: "Customers", href: "/dashboard/customers", icon: Users },
      { name: "Customer Categories", href: "/dashboard/customers/categories", icon: Tag },
    ],
  },
  {
    title: "Discount Management",
    items: [
      { name: "Discounts", href: "/dashboard/discounts", icon: Tag },
      { name: "Discount Rules", href: "/dashboard/discounts/rules", icon: Settings },
    ],
  },
  {
    title: "Compliance & Security",
    items: [
      { name: "Inspections", href: "/dashboard/compliance/inspections", icon: Eye },
      { name: "Violations", href: "/dashboard/compliance/violations", icon: Shield },
      { name: "Health Standards", href: "/dashboard/compliance/health", icon: FileText },
    ],
  },
  {
    title: "Reports & Analytics",
    items: [
      { name: "Financial Reports", href: "/dashboard/reports/financial", icon: BarChart3 },
      { name: "Inventory Reports", href: "/dashboard/reports/inventory", icon: Package },
      { name: "Compliance Reports", href: "/dashboard/reports/compliance", icon: FileText },
      { name: "Custom Reports", href: "/dashboard/reports/custom", icon: Settings },
    ],
  },
  {
    title: "Advanced Features",
    items: [
      { name: "Search & Discovery", href: "/dashboard/search", icon: Search },
      { name: "Notifications", href: "/dashboard/notifications", icon: Bell },
      { name: "Documents", href: "/dashboard/documents", icon: FileText },
      { name: "Parking Management", href: "/dashboard/parking", icon: Car },
      { name: "HR Management", href: "/dashboard/hr", icon: Users },
      { name: "Notices & Alerts", href: "/dashboard/notices", icon: Bell },
      { name: "Reviews & Ratings", href: "/dashboard/reviews", icon: Star },
      { name: "AI Features", href: "/dashboard/ai", icon: Cpu },
      { name: "Surveillance", href: "/dashboard/surveillance", icon: Camera },
      { name: "IoT Integration", href: "/dashboard/iot", icon: Cpu },
    ],
  },
  {
    title: "System",
    items: [
      { name: "Settings", href: "/dashboard/settings", icon: Settings },
      { name: "Help & Support", href: "/dashboard/help", icon: HelpCircle },
    ],
  },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(["Dashboard", "User Management"]);
  const pathname = usePathname();

  const toggleSection = (title: string) => {
    setExpandedSections(prev =>
      prev.includes(title)
        ? prev.filter(section => section !== title)
        : [...prev, title]
    );
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const SidebarContent = () => (
    <div className="flex h-full max-h-screen flex-col gap-2">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <Building2 className="h-6 w-6" />
          <span className="">Market Master</span>
        </Link>
      </div>
      
      <ScrollArea className="flex-1 px-4 py-2">
        <div className="space-y-4">
          {navigation.map((section) => (
            <div key={section.title} className="space-y-1">
              <Button
                variant="ghost"
                className="w-full justify-start px-2 text-sm font-medium"
                onClick={() => toggleSection(section.title)}
              >
                {expandedSections.includes(section.title) ? (
                  <ChevronDown className="mr-2 h-4 w-4" />
                ) : (
                  <ChevronRight className="mr-2 h-4 w-4" />
                )}
                {section.title}
              </Button>
              
              {expandedSections.includes(section.title) && (
                <div className="space-y-1 pl-4">
                  {section.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "sidebar-item",
                        isActive(item.href) && "sidebar-item-active"
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="mt-auto p-4">
        <Button variant="outline" className="w-full justify-start">
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      {/* Sidebar for Desktop */}
      <div className="hidden border-r bg-muted/40 md:block">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 md:hidden"
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex flex-col">
        {/* Header */}
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
          </Sheet>

          <div className="w-full flex-1">
            <form>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products, vendors, markets..."
                  className="w-full appearance-none bg-background pl-8 shadow-none md:w-2/3 lg:w-1/3"
                />
              </div>
            </form>
          </div>

          <Button variant="outline" size="icon" className="ml-auto h-8 w-8">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Notifications</span>
          </Button>

          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src="/avatars/01.png" alt="User" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="hidden md:block">
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-muted-foreground">Super Admin</p>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}