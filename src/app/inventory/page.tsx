'use client';

import { useState } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Trash2, 
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  Truck,
  Warehouse,
  Tag,
  DollarSign,
  Stock,
  ShoppingCart,
  RefreshCw,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Menu,
  Bell,
  Settings,
  LogOut,
  Home,
  Users,
  Store,
  CreditCard,
  FileText,
  Calendar,
  X,
  Save,
  Copy,
  Share2,
  Link,
  ExternalLink,
  Bookmark,
  Hash,
  Percent,
  Calculator,
  PieChart,
  LineChart,
  AreaChart,
  ScatterChart,
  Minus,
  PlusCircle,
  MinusCircle,
  Maximize2,
  Minimize2,
  RotateCw,
  RotateCcw,
  Move,
  GripVertical,
  GripHorizontal,
  Layers,
  Grid,
  List,
  Columns,
  Layout,
  Sidebar,
  PanelLeft,
  PanelRight,
  PanelTop,
  PanelBottom,
  Terminal,
  Code,
  Cpu,
  HardDrive,
  Wifi,
  Battery,
  Signal,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Square,
  Circle,
  Triangle,
  Hexagon,
  Diamond,
  Sun,
  Moon,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Wind,
  Thermometer,
  Droplet,
  Flame,
  Magnet,
  Compass,
  Navigation,
  Map,
  MapPin,
  Flag,
  MessageCircle,
  Send,
  Paperclip,
  PaperPlane,
  User,
  UserCheck,
  UserX,
  UserMinus,
  Crown,
  Gem,
  Coins,
  Wallet,
  Banknote,
  Receipt,
  Invoice,
  Abacus,
  Ruler,
  PenTool,
  Brush,
  Palette,
  Type,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Indent,
  Outdent,
  ListOrdered,
  ListUnordered,
  Check,
  CheckSquare,
  Square,
  Radio,
  ToggleLeft,
  ToggleRight,
  Switch,
  Slider,
  Volume,
  Volume1,
  Headphones,
  Speaker,
  Mic2,
  MicOff,
  VideoOff,
  Video,
  Camera,
  CameraOff,
  Image,
  ImageOff,
  FileText as FileTextIcon,
  FilePlus,
  FileMinus,
  FileCheck,
  FileX,
  FileSearch,
  FileArchive,
  FileCode,
  FileVideo,
  FileAudio,
  FileImage,
  FileDown,
  FileUp,
  FileInput,
  FileOutput,
  FileSymlink,
  FileDuplicate,
  FileCopy,
  FilePaste,
  FileCut,
  FileEdit,
  FileSave,
  FilePrint,
  FileDownload,
  FileUpload,
  FileLock,
  FileUnlock,
  FileWarning,
  FileQuestion,
  Zap,
  Target,
  Award,
  Star,
  Heart,
  AtSign
} from 'lucide-react';

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = [
    { id: 'all', name: 'All Products', count: 1234 },
    { id: 'electronics', name: 'Electronics', count: 456 },
    { id: 'clothing', name: 'Clothing', count: 789 },
    { id: 'food', name: 'Food & Beverages', count: 234 },
    { id: 'hardware', name: 'Hardware', count: 123 },
    { id: 'other', name: 'Other', count: 132 }
  ];

  const products = [
    {
      id: 1,
      name: 'Samsung Galaxy A54',
      category: 'Electronics',
      sku: 'SGA54-001',
      stock: 45,
      price: 'UGX 1,200,000',
      status: 'in-stock',
      trend: 'up',
      change: '+12%',
      image: '📱',
      description: 'Latest Samsung smartphone with advanced features',
      supplier: 'Samsung Uganda',
      location: 'Warehouse A, Rack 1',
      lastUpdated: '2 hours ago'
    },
    {
      id: 2,
      name: 'Nike Air Max 90',
      category: 'Clothing',
      sku: 'NAM90-002',
      stock: 23,
      price: 'UGX 350,000',
      status: 'low-stock',
      trend: 'down',
      change: '-5%',
      image: '👟',
      description: 'Classic Nike running shoes',
      supplier: 'Nike Store Uganda',
      location: 'Warehouse B, Rack 3',
      lastUpdated: '1 hour ago'
    },
    {
      id: 3,
      name: 'Coca-Cola 500ml',
      category: 'Food & Beverages',
      sku: 'CC500-003',
      stock: 156,
      price: 'UGX 3,500',
      status: 'in-stock',
      trend: 'up',
      change: '+8%',
      image: '🥤',
      description: 'Refreshing soft drink',
      supplier: 'Coca-Cola Uganda',
      location: 'Warehouse C, Rack 2',
      lastUpdated: '30 minutes ago'
    },
    {
      id: 4,
      name: 'Dewalt Drill Set',
      category: 'Hardware',
      sku: 'DDS-004',
      stock: 0,
      price: 'UGX 850,000',
      status: 'out-of-stock',
      trend: 'down',
      change: '-15%',
      image: '🔧',
      description: 'Professional drill set with accessories',
      supplier: 'Dewalt Uganda',
      location: 'Warehouse A, Rack 4',
      lastUpdated: '3 hours ago'
    },
    {
      id: 5,
      name: 'Apple MacBook Pro',
      category: 'Electronics',
      sku: 'MBP-005',
      stock: 12,
      price: 'UGX 4,500,000',
      status: 'in-stock',
      trend: 'up',
      change: '+18%',
      image: '💻',
      description: 'High-performance laptop for professionals',
      supplier: 'Apple Uganda',
      location: 'Warehouse B, Rack 1',
      lastUpdated: '4 hours ago'
    },
    {
      id: 6,
      name: 'Adidas Football',
      category: 'Sports',
      sku: 'AFB-006',
      stock: 67,
      price: 'UGX 120,000',
      status: 'in-stock',
      trend: 'stable',
      change: '0%',
      image: '⚽',
      description: 'Professional football',
      supplier: 'Adidas Uganda',
      location: 'Warehouse C, Rack 3',
      lastUpdated: '1 hour ago'
    }
  ];

  const stats = [
    {
      title: 'Total Products',
      value: '1,234',
      change: '+12%',
      trend: 'up',
      icon: Package,
      gradient: 'gradient-primary'
    },
    {
      title: 'Low Stock Items',
      value: '23',
      change: '-5%',
      trend: 'down',
      icon: AlertCircle,
      gradient: 'gradient-warning'
    },
    {
      title: 'Out of Stock',
      value: '8',
      change: '+2',
      trend: 'up',
      icon: X,
      gradient: 'gradient-danger'
    },
    {
      title: 'Total Value',
      value: 'UGX 45.2M',
      change: '+18%',
      trend: 'up',
      icon: DollarSign,
      gradient: 'gradient-success'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock':
        return 'badge-success';
      case 'low-stock':
        return 'badge-warning';
      case 'out-of-stock':
        return 'badge-danger';
      default:
        return 'badge-info';
    }
  };

  const menuItems = [
    { icon: Home, label: 'Dashboard', active: false },
    { icon: Users, label: 'User Management', badge: '12' },
    { icon: Store, label: 'Markets', badge: '8' },
    { icon: Package, label: 'Inventory', badge: '234', active: true },
    { icon: ShoppingCart, label: 'POS System' },
    { icon: CreditCard, label: 'VAT & Revenue' },
    { icon: Truck, label: 'Gate Management' },
    { icon: BarChart3, label: 'Reports' },
    { icon: FileText, label: 'Documents' },
    { icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Modern Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 sidebar-modern transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Inventory</h1>
              <p className="text-xs text-gray-400">Management System</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`sidebar-item w-full flex items-center justify-between ${item.active ? 'active' : ''}`}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </div>
              {item.badge && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">Admin User</p>
              <p className="text-xs text-gray-400">Inventory Manager</p>
            </div>
            <button className="text-gray-400 hover:text-white">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Modern Header */}
        <header className="nav-modern">
          <div className="container-modern">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden text-gray-600 hover:text-gray-900"
                >
                  <Menu className="w-6 h-6" />
                </button>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-modern pl-10 pr-4 py-2 w-64 md:w-96"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button className="btn-modern bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Add Product</span>
                </button>
                <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Inventory Content */}
        <main className="container-modern section-modern">
          {/* Page Header */}
          <div className="mb-8 animate-fadeInUp">
            <h1 className="text-display mb-2">Inventory Management</h1>
            <p className="text-body text-lg">
              Manage your products, track stock levels, and monitor inventory performance.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid-modern grid-cols-4-modern mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="stats-card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={`stats-icon ${stat.gradient}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="stats-value">{stat.value}</div>
                <div className="stats-label">{stat.title}</div>
                <div className={`stats-change ${stat.trend === 'up' ? 'positive' : 'negative'}`}>
                  {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3 inline mr-1" /> : <ArrowDownRight className="w-3 h-3 inline mr-1" />}
                  {stat.change} from last month
                </div>
              </div>
            ))}
          </div>

          {/* Filters and Controls */}
          <div className="card-modern p-6 mb-8 animate-fadeInUp">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-gray-500" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="input-modern py-2 px-3"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name} ({category.count})
                      </option>
                    ))}
                  </select>
                </div>
                <button className="btn-modern bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
                <button className="btn-modern bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2">
                  <RefreshCw className="w-4 h-4" />
                  <span>Refresh</span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-purple-100 text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid/List */}
          {viewMode === 'grid' ? (
            <div className="grid-modern grid-cols-3-modern">
              {products.map((product) => (
                <div key={product.id} className="card-modern p-6 animate-fadeInUp hover-lift">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl flex items-center justify-center text-2xl">
                      {product.image}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`badge-modern ${getStatusColor(product.status)}`}>
                        {product.status.replace('-', ' ')}
                      </span>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">SKU:</span>
                      <span className="font-medium">{product.sku}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Stock:</span>
                      <span className="font-medium">{product.stock} units</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Price:</span>
                      <span className="font-medium">{product.price}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className={`flex items-center space-x-1 text-sm ${
                      product.trend === 'up' ? 'text-green-600' : 
                      product.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {product.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : 
                       product.trend === 'down' ? <TrendingDown className="w-4 h-4" /> : 
                       <Minus className="w-4 h-4" />}
                      <span>{product.change}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-700">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-700">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card-modern overflow-hidden animate-fadeInUp">
              <div className="overflow-x-auto">
                <table className="table-modern">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>SKU</th>
                      <th>Stock</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Trend</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg flex items-center justify-center text-sm">
                              {product.image}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{product.name}</p>
                              <p className="text-xs text-gray-500">{product.supplier}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge-modern badge-info">{product.category}</span>
                        </td>
                        <td className="font-mono text-sm">{product.sku}</td>
                        <td>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{product.stock}</span>
                            <span className="text-gray-500 text-sm">units</span>
                          </div>
                        </td>
                        <td className="font-medium">{product.price}</td>
                        <td>
                          <span className={`badge-modern ${getStatusColor(product.status)}`}>
                            {product.status.replace('-', ' ')}
                          </span>
                        </td>
                        <td>
                          <div className={`flex items-center space-x-1 text-sm ${
                            product.trend === 'up' ? 'text-green-600' : 
                            product.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {product.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : 
                             product.trend === 'down' ? <TrendingDown className="w-4 h-4" /> : 
                             <Minus className="w-4 h-4" />}
                            <span>{product.change}</span>
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-700">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-gray-600 hover:text-gray-700">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}