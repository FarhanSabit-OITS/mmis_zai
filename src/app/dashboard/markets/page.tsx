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
  MapPin, 
  Building2, 
  Users, 
  Store,
  TrendingUp,
  Calendar,
  Phone,
  Mail,
  Globe,
  Settings
} from "lucide-react";

const markets = [
  {
    id: 1,
    name: "Owino Market",
    type: "Permanent",
    category: "General Merchandise",
    city: "Kampala",
    district: "Kampala Central",
    status: "Active",
    totalShops: 850,
    occupiedShops: 812,
    marketMaster: "Grace Nantume",
    phone: "+256 702 456789",
    email: "owino@marketmaster.ug",
    monthlyRevenue: "UGX 12.5M",
    establishedDate: "1975-01-15",
    lastInspection: "2024-01-10",
    rating: 4.2,
  },
  {
    id: 2,
    name: "Nakawa Market",
    type: "Permanent",
    category: "Fresh Produce",
    city: "Kampala",
    district: "Nakawa",
    status: "Active",
    totalShops: 450,
    occupiedShops: 423,
    marketMaster: "John Ssebadduka",
    phone: "+256 702 567890",
    email: "nakawa@marketmaster.ug",
    monthlyRevenue: "UGX 8.3M",
    establishedDate: "1982-03-20",
    lastInspection: "2024-01-12",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Kikuubo Market",
    type: "Permanent",
    category: "Electronics",
    city: "Kampala",
    district: "Kampala Central",
    status: "Active",
    totalShops: 320,
    occupiedShops: 298,
    marketMaster: "Peter Okello",
    phone: "+256 702 678901",
    email: "kikuubo@marketmaster.ug",
    monthlyRevenue: "UGX 15.7M",
    establishedDate: "1990-06-10",
    lastInspection: "2024-01-08",
    rating: 4.0,
  },
  {
    id: 4,
    name: "Jinja Road Market",
    type: "Permanent",
    category: "Textiles",
    city: "Kampala",
    district: "Nakawa",
    status: "Active",
    totalShops: 280,
    occupiedShops: 265,
    marketMaster: "Fatuma Namazzi",
    phone: "+256 702 789012",
    email: "jinjaroad@marketmaster.ug",
    monthlyRevenue: "UGX 6.8M",
    establishedDate: "1985-11-25",
    lastInspection: "2024-01-14",
    rating: 3.8,
  },
  {
    id: 5,
    name: "Wandegeya Market",
    type: "Permanent",
    category: "Food & Restaurants",
    city: "Kampala",
    district: "Kampala Central",
    status: "Active",
    totalShops: 180,
    occupiedShops: 175,
    marketMaster: "Sarah Nalwoga",
    phone: "+256 702 890123",
    email: "wandegeya@marketmaster.ug",
    monthlyRevenue: "UGX 4.2M",
    establishedDate: "1978-09-15",
    lastInspection: "2024-01-11",
    rating: 4.3,
  },
  {
    id: 6,
    name: "Kawempe Market",
    type: "Permanent",
    category: "General Merchandise",
    city: "Kampala",
    district: "Kawempe",
    status: "Maintenance",
    totalShops: 220,
    occupiedShops: 198,
    marketMaster: "Joseph Muwonge",
    phone: "+256 702 901234",
    email: "kawempe@marketmaster.ug",
    monthlyRevenue: "UGX 3.5M",
    establishedDate: "1980-04-30",
    lastInspection: "2024-01-05",
    rating: 3.6,
  },
];

const typeColors = {
  Permanent: "bg-green-100 text-green-800",
  Temporary: "bg-yellow-100 text-yellow-800",
  Seasonal: "bg-blue-100 text-blue-800",
};

const statusColors = {
  Active: "bg-green-100 text-green-800",
  Maintenance: "bg-orange-100 text-orange-800",
  Closed: "bg-red-100 text-red-800",
  UnderConstruction: "bg-gray-100 text-gray-800",
};

export default function MarketsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedCity, setSelectedCity] = useState("all");

  const filteredMarkets = markets.filter((market) => {
    const matchesSearch = market.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         market.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "all" || market.type === selectedType;
    const matchesStatus = selectedStatus === "all" || market.status === selectedStatus;
    const matchesCity = selectedCity === "all" || market.city === selectedCity;
    
    return matchesSearch && matchesType && matchesStatus && matchesCity;
  });

  const occupancyRate = (occupied: number, total: number) => {
    return Math.round((occupied / total) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Market Management</h1>
          <p className="text-muted-foreground">
            Manage markets, shops, and market operations
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Market
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Markets</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">21</div>
            <p className="text-xs text-muted-foreground">Across 5 cities</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shops</CardTitle>
            <Store className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,450</div>
            <p className="text-xs text-muted-foreground">2,187 occupied</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">UGX 51M</div>
            <p className="text-xs text-muted-foreground">+8.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89.3%</div>
            <p className="text-xs text-muted-foreground">Average occupancy</p>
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
                  placeholder="Search markets by name or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Permanent">Permanent</SelectItem>
                <SelectItem value="Temporary">Temporary</SelectItem>
                <SelectItem value="Seasonal">Seasonal</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Maintenance">Maintenance</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
                <SelectItem value="UnderConstruction">Under Construction</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by city" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                <SelectItem value="Kampala">Kampala</SelectItem>
                <SelectItem value="Jinja">Jinja</SelectItem>
                <SelectItem value="Mbarara">Mbarara</SelectItem>
                <SelectItem value="Gulu">Gulu</SelectItem>
                <SelectItem value="Mbale">Mbale</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Markets Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Markets</CardTitle>
              <CardDescription>
                Showing {filteredMarkets.length} of {markets.length} markets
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
                  <TableHead>Market</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Shops</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMarkets.map((market) => (
                  <TableRow key={market.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{market.name}</div>
                        <div className="text-sm text-muted-foreground">{market.category}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <Users className="h-3 w-3" />
                          {market.marketMaster}
                        </div>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <Phone className="h-3 w-3" />
                          {market.phone}
                        </div>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <Mail className="h-3 w-3" />
                          {market.email}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={typeColors[market.type as keyof typeof typeColors]}>
                        {market.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {market.city}
                        </div>
                        <div className="text-muted-foreground">{market.district}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{market.occupiedShops} / {market.totalShops}</div>
                        <div className="text-muted-foreground">
                          {occupancyRate(market.occupiedShops, market.totalShops)}% occupied
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">{market.monthlyRevenue}</div>
                      <div className="text-xs text-muted-foreground">per month</div>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[market.status as keyof typeof statusColors]}>
                        {market.status}
                      </Badge>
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
                            Edit Market
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Store className="mr-2 h-4 w-4" />
                            Manage Shops
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Users className="mr-2 h-4 w-4" />
                            Manage Vendors
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <TrendingUp className="mr-2 h-4 w-4" />
                            View Analytics
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Settings className="mr-2 h-4 w-4" />
                            Market Settings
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

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Performing Markets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {markets.slice(0, 3).map((market, index) => (
                <div key={market.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium">{market.name}</div>
                      <div className="text-sm text-muted-foreground">{market.monthlyRevenue}</div>
                    </div>
                  </div>
                  <Badge variant="outline">{market.rating} ⭐</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Market Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>General Merchandise</span>
                <Badge variant="secondary">8 markets</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Fresh Produce</span>
                <Badge variant="secondary">5 markets</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Electronics</span>
                <Badge variant="secondary">3 markets</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Textiles</span>
                <Badge variant="secondary">3 markets</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Food & Restaurants</span>
                <Badge variant="secondary">2 markets</Badge>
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
                  <div className="font-medium">Inspection Completed</div>
                  <div className="text-muted-foreground">Owino Market - 2 hours ago</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <div className="text-sm">
                  <div className="font-medium">New Vendor Registered</div>
                  <div className="text-muted-foreground">Nakawa Market - 5 hours ago</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                <div className="text-sm">
                  <div className="font-medium">Maintenance Scheduled</div>
                  <div className="text-muted-foreground">Kawempe Market - 1 day ago</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                <div className="text-sm">
                  <div className="font-medium">Revenue Report Generated</div>
                  <div className="text-muted-foreground">All Markets - 2 days ago</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}