'use client';

import { useState, useEffect } from 'react';
import { 
  Users, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Store,
  ArrowUpRight,
  ArrowDownRight,
  Menu,
  X,
  Bell,
  Search,
  Settings,
  LogOut,
  Home,
  BarChart3,
  FileText,
  CreditCard,
  Truck,
  Shield,
  UserPlus,
  Activity,
  Calendar,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  Plus,
  ChevronRight,
  Star,
  Award,
  Target,
  Zap,
  Globe,
  Database,
  Cloud,
  Lock,
  Key,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
  HelpCircle,
  MessageSquare,
  Video,
  Mic,
  Camera,
  Image,
  File,
  Folder,
  Archive,
  Upload,
  RefreshCw,
  Save,
  Copy,
  Share2,
  Link,
  ExternalLink,
  Heart,
  Bookmark,
  Tag,
  Hash,
  AtSign,
  Percent,
  Calculator,
  PieChart,
  LineChart,
  BarChart,
  AreaChart,
  ScatterChart,
  TrendingDown,
  Minus,
  PlusCircle,
  MinusCircle,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  MoreVertical,
  MoreHorizontal,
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
  Zap as ZapIcon,
  Magnet,
  Compass,
  Navigation,
  Map,
  MapPin as MapPinIcon,
  Flag,
  Bookmark as BookmarkIcon,
  Tag as TagIcon,
  MessageCircle,
  Send,
  Paperclip,
  PaperPlane,
  User,
  UserCheck,
  UserX,
  UserMinus,
  Users as UsersIcon,
  Crown,
  Gem,
  Coins,
  Wallet,
  CreditCard as CreditCardIcon,
  Banknote,
  Receipt,
  Invoice,
  Calculator as CalculatorIcon,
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
  Video as VideoIcon,
  Camera as CameraIcon,
  CameraOff,
  Image as ImageIcon,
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
  FileMinus as FileMinusIcon,
  FilePlus as FilePlusIcon,
  FileCheck as FileCheckIcon,
  FileX as FileXIcon,
  FileSearch as FileSearchIcon,
  FileArchive as FileArchiveIcon,
  FileCode as FileCodeIcon,
  FileVideo as FileVideoIcon,
  FileAudio as FileAudioIcon,
  FileImage as FileImageIcon,
  FileDown as FileDownIcon,
  FileUp as FileUpIcon,
  FileInput as FileInputIcon,
  FileOutput as FileOutputIcon,
  FileSymlink as FileSymlinkIcon,
  FileDuplicate as FileDuplicateIcon,
  FileCopy as FileCopyIcon,
  FilePaste as FilePasteIcon,
  FileCut as FileCutIcon,
  FileEdit as FileEditIcon,
  FileSave as FileSaveIcon,
  FilePrint as FilePrintIcon,
  FileDownload as FileDownloadIcon,
  FileUpload as FileUploadIcon,
  FileLock as FileLockIcon,
  FileUnlock as FileUnlockIcon,
  FileWarning as FileWarningIcon,
  FileQuestion as FileQuestionIcon
} from 'lucide-react';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(3);
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [isLoading, setIsLoading] = useState(false);

  const stats = [
    {
      title: 'Total Revenue',
      value: 'UGX 45,231,891',
      change: '+20.1%',
      trend: 'up',
      icon: DollarSign,
      gradient: 'gradient-primary'
    },
    {
      title: 'Active Vendors',
      value: '2,543',
      change: '+15.3%',
      trend: 'up',
      icon: Users,
      gradient: 'gradient-success'
    },
    {
      title: 'Total Orders',
      value: '12,234',
      change: '+8.7%',
      trend: 'up',
      icon: ShoppingCart,
      gradient: 'gradient-warning'
    },
    {
      title: 'Market Growth',
      value: '23.5%',
      change: '+2.4%',
      trend: 'up',
      icon: TrendingUp,
      gradient: 'gradient-info'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      user: 'John Okello',
      action: 'Registered new vendor',
      time: '2 minutes ago',
      avatar: '👤',
      status: 'success'
    },
    {
      id: 2,
      user: 'Sarah Nambi',
      action: 'Completed payment',
      time: '5 minutes ago',
      avatar: '👩',
      status: 'success'
    },
    {
      id: 3,
      user: 'Market Admin',
      action: 'Updated inventory',
      time: '10 minutes ago',
      avatar: '🏢',
      status: 'info'
    },
    {
      id: 4,
      user: 'David Ssewanyana',
      action: 'Added new product',
      time: '15 minutes ago',
      avatar: '👨',
      status: 'success'
    }
  ];

  const topMarkets = [
    {
      name: 'Kampala Central Market',
      vendors: 428,
      revenue: 'UGX 12,450,000',
      growth: '+12.5%',
      status: 'active'
    },
    {
      name: 'Jinja Central Market',
      vendors: 312,
      revenue: 'UGX 8,230,000',
      growth: '+8.3%',
      status: 'active'
    },
    {
      name: 'Mbarara Market',
      vendors: 256,
      revenue: 'UGX 6,780,000',
      growth: '+15.7%',
      status: 'active'
    },
    {
      name: 'Gulu Main Market',
      vendors: 198,
      revenue: 'UGX 4,560,000',
      growth: '+6.2%',
      status: 'active'
    }
  ];

  const menuItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: Users, label: 'User Management', badge: '12' },
    { icon: Store, label: 'Markets', badge: '8' },
    { icon: Package, label: 'Inventory', badge: '234' },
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
              <Store className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Market Master</h1>
              <p className="text-xs text-gray-400">KCCA System</p>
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
              <p className="text-xs text-gray-400">Super Admin</p>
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
                    placeholder="Search markets, vendors, products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-modern pl-10 pr-4 py-2 w-64 md:w-96"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                  {notifications > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>
                <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Admin</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="container-modern section-modern">
          {/* Page Header */}
          <div className="mb-8 animate-fadeInUp">
            <h1 className="text-display mb-2">Dashboard Overview</h1>
            <p className="text-body text-lg">
              Welcome back! Here's what's happening in your markets today.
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

          {/* Main Grid */}
          <div className="grid-modern grid-cols-3-modern">
            {/* Recent Activities */}
            <div className="lg:col-span-2">
              <div className="card-modern p-6 animate-fadeInUp">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-heading">Recent Activities</h2>
                  <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center text-lg">
                        {activity.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{activity.user}</p>
                        <p className="text-sm text-gray-600">{activity.action}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{activity.time}</p>
                        <div className={`w-2 h-2 rounded-full mt-1 ${
                          activity.status === 'success' ? 'bg-green-500' : 
                          activity.status === 'error' ? 'bg-red-500' : 'bg-blue-500'
                        }`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Markets */}
            <div>
              <div className="card-modern p-6 animate-fadeInUp">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-heading">Top Markets</h2>
                  <button className="text-purple-600 hover:text-purple-700">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-4">
                  {topMarkets.map((market, index) => (
                    <div key={index} className="p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-purple-50 hover:to-blue-50 transition-all duration-200 cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{market.name}</h3>
                        <span className="text-green-600 text-sm font-medium">{market.growth}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{market.vendors} vendors</span>
                        <span className="font-medium text-gray-900">{market.revenue}</span>
                      </div>
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                          style={{ width: `${Math.random() * 40 + 60}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <div className="card-modern p-6 animate-fadeInUp">
              <h2 className="text-heading mb-6">Quick Actions</h2>
              <div className="grid-modern grid-cols-4-modern">
                <button className="btn-modern bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-xl flex items-center space-x-3">
                  <UserPlus className="w-5 h-5" />
                  <span className="font-medium">Add Vendor</span>
                </button>
                <button className="btn-modern bg-gradient-to-r from-green-600 to-teal-600 text-white p-4 rounded-xl flex items-center space-x-3">
                  <Plus className="w-5 h-5" />
                  <span className="font-medium">New Order</span>
                </button>
                <button className="btn-modern bg-gradient-to-r from-orange-600 to-red-600 text-white p-4 rounded-xl flex items-center space-x-3">
                  <FileText className="w-5 h-5" />
                  <span className="font-medium">Generate Report</span>
                </button>
                <button className="btn-modern bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-xl flex items-center space-x-3">
                  <CreditCard className="w-5 h-5" />
                  <span className="font-medium">Collect VAT</span>
                </button>
              </div>
            </div>
          </div>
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