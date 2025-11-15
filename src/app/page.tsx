import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  Users, 
  ShoppingCart, 
  TrendingUp, 
  Shield, 
  Globe,
  ArrowRight,
  CheckCircle,
  BarChart3,
  Package,
  CreditCard,
  FileText,
  Lock
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold">Market Master System</h1>
                <p className="text-xs text-muted-foreground">Uganda MMIS</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#features" className="text-sm font-medium hover:text-primary">
                Features
              </Link>
              <Link href="#modules" className="text-sm font-medium hover:text-primary">
                Modules
              </Link>
              <Link href="#about" className="text-sm font-medium hover:text-primary">
                About
              </Link>
              <Link href="/auth/login">
                <Button size="sm">Sign In</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6">
            <Badge variant="outline" className="w-fit">
              <Shield className="mr-2 h-4 w-4" />
              KCCA Approved System
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Comprehensive Market
              <span className="block text-primary">Management System</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Empowering Kampala Capital City Authority with advanced tools for market operations, 
              revenue collection, and regulatory compliance across 21 cities and multiple markets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/login">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Learn More
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>21 Cities</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>15 User Roles</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>24 Modules</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-8">
              <div className="grid grid-cols-2 gap-4 h-full">
                <Card className="animate-fade-in">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">+30%</div>
                    <p className="text-xs text-muted-foreground">Efficiency</p>
                  </CardContent>
                </Card>
                <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Compliance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">+25%</div>
                    <p className="text-xs text-muted-foreground">Rate</p>
                  </CardContent>
                </Card>
                <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Processing</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-600">-50%</div>
                    <p className="text-xs text-muted-foreground">Time</p>
                  </CardContent>
                </Card>
                <Card className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Satisfaction</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-600">4.5/5</div>
                    <p className="text-xs text-muted-foreground">Rating</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to manage markets efficiently, collect revenue, and ensure compliance
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="card-hover">
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Multi-level role-based access control with 15 different user roles
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="card-hover">
            <CardHeader>
              <Building2 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Market Operations</CardTitle>
              <CardDescription>
                Complete market and shop management with automated rent collection
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="card-hover">
            <CardHeader>
              <Package className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Inventory Management</CardTitle>
              <CardDescription>
                Real-time stock tracking with barcode and QR code generation
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="card-hover">
            <CardHeader>
              <CreditCard className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Payment Processing</CardTitle>
              <CardDescription>
                Integrated payment gateways with mobile money and bank support
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="card-hover">
            <CardHeader>
              <BarChart3 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Analytics & Reports</CardTitle>
              <CardDescription>
                Comprehensive reporting with AI-powered insights and predictions
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="card-hover">
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Compliance</CardTitle>
              <CardDescription>
                Health and safety monitoring with automated inspections
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="container mx-auto px-4 py-16 bg-muted/50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Complete Module Suite</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            24 comprehensive modules covering all aspects of market management
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            "User Management", "Market Operations", "Inventory Management",
            "Gate Management", "POS System", "Customer Management",
            "Finance & VAT", "Discount Management", "Search & Discovery",
            "Reports & Analytics", "Compliance & Security", "Notifications",
            "Documents Management", "Parking Management", "HR Management",
            "Notice System", "Reviews & Ratings", "AI Features",
            "Surveillance", "IoT Integration", "Business Centers",
            "Mobile Access", "Due Management", "Supplier Portal"
          ].map((module, index) => (
            <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-background">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
              <span className="text-sm font-medium">{module}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-4 text-center">
          <div>
            <div className="text-4xl font-bold text-primary mb-2">21</div>
            <p className="text-muted-foreground">Cities Covered</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">15</div>
            <p className="text-muted-foreground">User Roles</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">24</div>
            <p className="text-muted-foreground">Core Modules</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">150+</div>
            <p className="text-muted-foreground">Features</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="text-center p-8 market-gradient text-white">
          <CardHeader className="pb-4">
            <CardTitle className="text-3xl mb-4">Ready to Transform Market Management?</CardTitle>
            <CardDescription className="text-lg text-white/90">
              Join the comprehensive market management solution trusted by KCCA
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/login">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Sign In to Dashboard
                </Button>
              </Link>
              <Link href="#about">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-primary">
                  Learn More
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <span className="font-bold">Market Master</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Comprehensive market management system for Uganda's markets
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/auth/login" className="hover:text-primary">Dashboard</Link></li>
                <li><Link href="#features" className="hover:text-primary">Features</Link></li>
                <li><Link href="#modules" className="hover:text-primary">Modules</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Documentation</Link></li>
                <li><Link href="#" className="hover:text-primary">Help Center</Link></li>
                <li><Link href="#" className="hover:text-primary">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-primary">Compliance</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Market Master System. Powered by KCCA Uganda.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}