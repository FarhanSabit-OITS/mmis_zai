"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Search, 
  Plus, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Package, 
  AlertTriangle, 
  TrendingUp,
  TrendingDown,
  Barcode,
  QrCode,
  Box,
  Tag,
  DollarSign,
  Calendar,
  ArrowUpDown
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Samsung Galaxy A54",
    sku: "SG-A54-128",
    category: "Electronics",
    barcode: "1234567890123",
    qrCode: "QR-SG-A54-128",
    supplier: "Samsung Uganda",
    currentStock: 45,
    minStock: 10,
    maxStock: 100,
    unitPrice: 850000,
    unitCost: 750000,
    location: "Warehouse A, Room 1, Rack 3",
    lastUpdated: "2024-01-15 10:30",
    status: "In Stock",
    trend: "up",
    monthlySales: 28,
  },
  {
    id: 2,
    name: "Nokia 3310 Classic",
    sku: "NK-3310-CL",
    category: "Electronics",
    barcode: "1234567890124",
    qrCode: "QR-NK-3310-CL",
    supplier: "Nokia Uganda",
    currentStock: 8,
    minStock: 15,
    maxStock: 50,
    unitPrice: 120000,
    unitCost: 95000,
    location: "Warehouse A, Room 2, Rack 1",
    lastUpdated: "2024-01-15 09:15",
    status: "Low Stock",
    trend: "down",
    monthlySales: 42,
  },
  {
    id: 3,
    name: "Cotton T-Shirt",
    sku: "CT-TS-L-BLK",
    category: "Clothing",
    barcode: "1234567890125",
    qrCode: "QR-CT-TS-L-BLK",
    supplier: "Local Textiles Ltd",
    currentStock: 120,
    minStock: 25,
    maxStock: 200,
    unitPrice: 25000,
    unitCost: 18000,
    location: "Warehouse B, Room 1, Rack 5",
    lastUpdated: "2024-01-15 11:45",
    status: "In Stock",
    trend: "up",
    monthlySales: 65,
  },
  {
    id: 4,
    name: "Fresh Tomatoes",
    sku: "FT-TOM-1KG",
    category: "Fresh Produce",
    barcode: "1234567890126",
    qrCode: "QR-FT-TOM-1KG",
    supplier: "Farmers Cooperative",
    currentStock: 250,
    minStock: 100,
    maxStock: 500,
    unitPrice: 5000,
    unitCost: 3500,
    location: "Cold Storage, Section A",
    lastUpdated: "2024-01-15 06:00",
    status: "In Stock",
    trend: "stable",
    monthlySales: 180,
  },
  {
    id: 5,
    name: "HP Laptop 15",
    sku: "HP-LP15-I5",
    category: "Electronics",
    barcode: "1234567890127",
    qrCode: "QR-HP-LP15-I5",
    supplier: "HP Uganda",
    currentStock: 0,
    minStock: 5,
    maxStock: 20,
    unitPrice: 2500000,
    unitCost: 2200000,
    location: "Warehouse A, Room 3, Rack 2",
    lastUpdated: "2024-01-14 16:30",
    status: "Out of Stock",
    trend: "down",
    monthlySales: 12,
  },
  {
    id: 6,
    name: "Rice 5kg Bag",
    sku: "RC-RIC-5KG",
    category: "Food Grains",
    barcode: "1234567890128",
    qrCode: "QR-RC-RIC-5KG",
    supplier: "Uganda Grain Millers",
    currentStock: 180,
    minStock: 50,
    maxStock: 300,
    unitPrice: 18000,
    unitCost: 15000,
    location: "Warehouse C, Room 1, Rack 4",
    lastUpdated: "2024-01-15 08:20",
    status: "In Stock",
    trend: "up",
    monthlySales: 95,
  },
];

const statusColors = {
  "In Stock": "bg-green-100 text-green-800",
  "Low Stock": "bg-yellow-100 text-yellow-800",
  "Out of Stock": "bg-red-100 text-red-800",
  "Discontinued": "bg-gray-100 text-gray-800",
};

const statusIcons = {
  "In Stock": <Package className="h-4 w-4 text-green-500" />,
  "Low Stock": <AlertTriangle className="h-4 w-4 text-yellow-500" />,
  "Out of Stock": <AlertTriangle className="h-4 w-4 text-red-500" />,
  "Discontinued": <Package className="h-4 w-4 text-gray-500" />,
};

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.barcode.includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || product.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name);
      case "stock":
        return b.currentStock - a.currentStock;
      case "price":
        return b.unitPrice - a.unitPrice;
      case "sales":
        return b.monthlySales - a.monthlySales;
      default:
        return 0;
    }
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Product Management</h1>
          <p className="text-muted-foreground">
            Manage products, inventory levels, and supplier information
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Barcode className="mr-2 h-4 w-4" />
            Generate Barcode
          </Button>
          <Button variant="outline">
            <QrCode className="mr-2 h-4 w-4" />
            Generate QR Code
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,847</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">Need restocking</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">UGX 45.2M</div>
            <p className="text-xs text-muted-foreground">Current inventory value</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products by name, SKU, or barcode..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Electronics">Electronics</SelectItem>
                <SelectItem value="Clothing">Clothing</SelectItem>
                <SelectItem value="Fresh Produce">Fresh Produce</SelectItem>
                <SelectItem value="Food Grains">Food Grains</SelectItem>
                <SelectItem value="Beverages">Beverages</SelectItem>
                <SelectItem value="Household">Household</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="In Stock">In Stock</SelectItem>
                <SelectItem value="Low Stock">Low Stock</SelectItem>
                <SelectItem value="Out of Stock">Out of Stock</SelectItem>
                <SelectItem value="Discontinued">Discontinued</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="stock">Stock Level</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="sales">Monthly Sales</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Products</CardTitle>
              <CardDescription>
                Showing {sortedProducts.length} of {products.length} products
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                Export
              </Button>
              <Button variant="outline" size="sm">
                Import
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted-foreground">SKU: {product.sku}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <Barcode className="h-3 w-3" />
                          {product.barcode}
                        </div>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <QrCode className="h-3 w-3" />
                          {product.qrCode}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{product.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{product.currentStock}</div>
                        <div className="text-sm text-muted-foreground">
                          Min: {product.minStock} | Max: {product.maxStock}
                        </div>
                        <div className="flex items-center gap-1">
                          {product.trend === "up" ? (
                            <TrendingUp className="h-3 w-3 text-green-500" />
                          ) : product.trend === "down" ? (
                            <TrendingDown className="h-3 w-3 text-red-500" />
                          ) : (
                            <ArrowUpDown className="h-3 w-3 text-gray-500" />
                          )}
                          <span className="text-xs text-muted-foreground">
                            {product.monthlySales} sold/month
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{formatCurrency(product.unitPrice)}</div>
                        <div className="text-sm text-muted-foreground">
                          Cost: {formatCurrency(product.unitCost)}
                        </div>
                        <div className="text-xs text-green-600">
                          Profit: {formatCurrency(product.unitPrice - product.unitCost)}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{product.supplier}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm max-w-[150px] truncate" title={product.location}>
                        <Box className="inline h-3 w-3 mr-1" />
                        {product.location}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {statusIcons[product.status as keyof typeof statusIcons]}
                        <Badge className={statusColors[product.status as keyof typeof statusColors]}>
                          {product.status}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Product
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Package className="mr-2 h-4 w-4" />
                            Update Stock
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Barcode className="mr-2 h-4 w-4" />
                            Print Barcode
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <QrCode className="mr-2 h-4 w-4" />
                            Print QR Code
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Tag className="mr-2 h-4 w-4" />
                            Update Price
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Box className="mr-2 h-4 w-4" />
                            Change Location
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Stock Updates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="mr-2 h-4 w-4" />
                Stock In
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <TrendingDown className="mr-2 h-4 w-4" />
                Stock Out
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Stock Adjustment
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Electronics</span>
                <Badge variant="secondary">342 products</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Clothing</span>
                <Badge variant="secondary">287 products</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Fresh Produce</span>
                <Badge variant="secondary">156 products</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Food Grains</span>
                <Badge variant="secondary">98 products</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <div className="text-sm">
                  <div className="font-medium">Stock Added</div>
                  <div className="text-muted-foreground">Samsung Galaxy A54 - 2 hours ago</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <div className="text-sm">
                  <div className="font-medium">New Product Added</div>
                  <div className="text-muted-foreground">HP Laptop 15 - 5 hours ago</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                <div className="text-sm">
                  <div className="font-medium">Low Stock Alert</div>
                  <div className="text-muted-foreground">Nokia 3310 - 1 day ago</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}