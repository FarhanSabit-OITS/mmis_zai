"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { 
  Search, 
  Filter, 
  Package, 
  Users, 
  Building2, 
  ShoppingCart, 
  FileText,
  Calendar,
  TrendingUp,
  Eye,
  MapPin,
  Phone,
  Mail,
  Barcode,
  QrCode,
  Tag,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  MoreHorizontal,
  ArrowUpDown,
  Star,
  ExternalLink
} from "lucide-react";

// Mock data for search results
const searchResults = {
  products: [
    {
      id: 1,
      name: "Samsung Galaxy A54",
      sku: "SG-A54-128",
      category: "Electronics",
      price: 850000,
      stock: 45,
      supplier: "Samsung Uganda",
      location: "Warehouse A, Room 1, Rack 3",
      barcode: "1234567890123",
      status: "In Stock",
      rating: 4.5,
    },
    {
      id: 2,
      name: "Nokia 3310 Classic",
      sku: "NK-3310-CL",
      category: "Electronics",
      price: 120000,
      stock: 8,
      supplier: "Nokia Uganda",
      location: "Warehouse A, Room 2, Rack 1",
      barcode: "1234567890124",
      status: "Low Stock",
      rating: 4.2,
    },
  ],
  users: [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@marketmaster.ug",
      role: "Super Admin",
      phone: "+256 702 123456",
      market: "All Markets",
      status: "Active",
      lastLogin: "2024-01-15 09:30",
    },
    {
      id: 2,
      name: "Grace Nantume",
      email: "grace.n@marketmaster.ug",
      role: "Market Master",
      phone: "+256 702 456789",
      market: "Owino Market",
      status: "Active",
      lastLogin: "2024-01-14 16:30",
    },
  ],
  markets: [
    {
      id: 1,
      name: "Owino Market",
      type: "Permanent",
      category: "General Merchandise",
      city: "Kampala",
      district: "Kampala Central",
      totalShops: 850,
      occupiedShops: 812,
      marketMaster: "Grace Nantume",
      phone: "+256 702 456789",
      status: "Active",
      rating: 4.2,
    },
    {
      id: 2,
      name: "Nakawa Market",
      type: "Permanent",
      category: "Fresh Produce",
      city: "Kampala",
      district: "Nakawa",
      totalShops: 450,
      occupiedShops: 423,
      marketMaster: "John Ssebadduka",
      phone: "+256 702 567890",
      status: "Active",
      rating: 4.5,
    },
  ],
  transactions: [
    {
      id: 1,
      type: "Sale",
      reference: "SALE-2024-001234",
      amount: 850000,
      customer: "John Kamau",
      product: "Samsung Galaxy A54",
      date: "2024-01-15 10:30",
      status: "Completed",
      paymentMethod: "Mobile Money",
    },
    {
      id: 2,
      type: "Rent Payment",
      reference: "RENT-2024-000567",
      amount: 150000,
      customer: "Sarah Nakato",
      market: "Owino Market",
      shop: "A-102",
      date: "2024-01-15 09:15",
      status: "Completed",
      paymentMethod: "Bank Transfer",
    },
  ],
  documents: [
    {
      id: 1,
      name: "Monthly Revenue Report - January 2024",
      type: "Report",
      category: "Financial",
      size: "2.4 MB",
      createdDate: "2024-01-15 08:00",
      createdBy: "System Admin",
      status: "Published",
    },
    {
      id: 2,
      name: "Market Inspection Checklist",
      type: "Form",
      category: "Compliance",
      size: "156 KB",
      createdDate: "2024-01-14 14:30",
      createdBy: "Health Inspector",
      status: "Draft",
    },
  ],
};

const recentSearches = [
  "Samsung Galaxy",
  "Owino Market",
  "John Doe",
  "January Reports",
  "Low Stock Items",
];

const popularSearches = [
  "Electronics",
  "Market Masters",
  "Revenue Reports",
  "VAT Payments",
  "Inspection Results",
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFilter, setSelectedFilter] = useState("relevance");
  const [activeTab, setActiveTab] = useState("all");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
      case "In Stock":
      case "Completed":
      case "Published":
        return "bg-green-100 text-green-800";
      case "Low Stock":
      case "Pending":
      case "Draft":
        return "bg-yellow-100 text-yellow-800";
      case "Inactive":
      case "Out of Stock":
      case "Cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const renderSearchResults = (category: string, data: any[]) => {
    if (data.length === 0) {
      return (
        <div className="text-center py-8 text-muted-foreground">
          <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No results found</p>
        </div>
      );
    }

    switch (category) {
      case "products":
        return (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.map((product) => (
              <Card key={product.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-medium">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.sku}</p>
                    </div>
                    <Badge className={getStatusColor(product.status)}>
                      {product.status}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Price:</span>
                      <span className="font-medium">{formatCurrency(product.price)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Stock:</span>
                      <span>{product.stock} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rating:</span>
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {product.rating}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case "users":
        return (
          <div className="space-y-4">
            {data.map((user) => (
              <Card key={user.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium">{user.name}</h3>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm">
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {user.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {user.market}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(user.status)}>
                        {user.status}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">{user.role}</p>
                      <p className="text-xs text-muted-foreground">
                        Last login: {user.lastLogin}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case "markets":
        return (
          <div className="grid gap-4 md:grid-cols-2">
            {data.map((market) => (
              <Card key={market.id}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-medium">{market.name}</h3>
                      <p className="text-sm text-muted-foreground">{market.category}</p>
                    </div>
                    <Badge className={getStatusColor(market.status)}>
                      {market.status}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Location:</span>
                      <span>{market.city}, {market.district}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Occupancy:</span>
                      <span>{market.occupiedShops}/{market.totalShops}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Market Master:</span>
                      <span>{market.marketMaster}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rating:</span>
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {market.rating}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case "transactions":
        return (
          <div className="space-y-4">
            {data.map((transaction) => (
              <Card key={transaction.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <ShoppingCart className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium">{transaction.type}</h3>
                        <p className="text-sm text-muted-foreground">{transaction.reference}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm">
                          <span>{transaction.customer}</span>
                          {transaction.product && <span>• {transaction.product}</span>}
                          {transaction.market && <span>• {transaction.market}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(transaction.amount)}</div>
                      <Badge className={getStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {transaction.paymentMethod}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {transaction.date}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case "documents":
        return (
          <div className="space-y-4">
            {data.map((document) => (
              <Card key={document.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium">{document.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {document.type} • {document.category}
                        </p>
                        <div className="flex items-center gap-4 mt-1 text-sm">
                          <span>{document.size}</span>
                          <span>•</span>
                          <span>Created by {document.createdBy}</span>
                          <span>•</span>
                          <span>{document.createdDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(document.status)}>
                        {document.status}
                      </Badge>
                      <div className="mt-2 flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Search & Discovery</h1>
          <p className="text-muted-foreground">
            Search across products, users, markets, transactions, and documents
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search anything... products, users, markets, transactions, documents"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-lg"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="products">Products</SelectItem>
                <SelectItem value="users">Users</SelectItem>
                <SelectItem value="markets">Markets</SelectItem>
                <SelectItem value="transactions">Transactions</SelectItem>
                <SelectItem value="documents">Documents</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedFilter} onValueChange={setSelectedFilter}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="alphabetical">A-Z</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>

          {/* Quick Filters */}
          <div className="flex gap-2 mt-4">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <Package className="h-3 w-3 mr-1" />
              Electronics
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <Users className="h-3 w-3 mr-1" />
              Market Masters
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <Building2 className="h-3 w-3 mr-1" />
              Kampala Markets
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <FileText className="h-3 w-3 mr-1" />
              Reports
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <Calendar className="h-3 w-3 mr-1" />
              This Week
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Recent and Popular Searches */}
      {!searchQuery && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Searches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentSearches.map((search, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-muted cursor-pointer"
                    onClick={() => handleSearch(search)}
                  >
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{search}</span>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Popular Searches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {popularSearches.map((search, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-muted cursor-pointer"
                    onClick={() => handleSearch(search)}
                  >
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span>{search}</span>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Search Results */}
      {searchQuery && (
        <Card>
          <CardHeader>
            <CardTitle>Search Results</CardTitle>
            <CardDescription>
              Found results for "{searchQuery}"
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="products">Products</TabsTrigger>
                <TabsTrigger value="users">Users</TabsTrigger>
                <TabsTrigger value="markets">Markets</TabsTrigger>
                <TabsTrigger value="transactions">Transactions</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-6">
                {Object.entries(searchResults).map(([category, data]) => (
                  data.length > 0 && (
                    <div key={category}>
                      <h3 className="text-lg font-semibold mb-4 capitalize">
                        {category} ({data.length})
                      </h3>
                      {renderSearchResults(category, data)}
                    </div>
                  )
                ))}
              </TabsContent>

              <TabsContent value="products">
                <h3 className="text-lg font-semibold mb-4">
                  Products ({searchResults.products.length})
                </h3>
                {renderSearchResults("products", searchResults.products)}
              </TabsContent>

              <TabsContent value="users">
                <h3 className="text-lg font-semibold mb-4">
                  Users ({searchResults.users.length})
                </h3>
                {renderSearchResults("users", searchResults.users)}
              </TabsContent>

              <TabsContent value="markets">
                <h3 className="text-lg font-semibold mb-4">
                  Markets ({searchResults.markets.length})
                </h3>
                {renderSearchResults("markets", searchResults.markets)}
              </TabsContent>

              <TabsContent value="transactions">
                <h3 className="text-lg font-semibold mb-4">
                  Transactions ({searchResults.transactions.length})
                </h3>
                {renderSearchResults("transactions", searchResults.transactions)}
              </TabsContent>

              <TabsContent value="documents">
                <h3 className="text-lg font-semibold mb-4">
                  Documents ({searchResults.documents.length})
                </h3>
                {renderSearchResults("documents", searchResults.documents)}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
}