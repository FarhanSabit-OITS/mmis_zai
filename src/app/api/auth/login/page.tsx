'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, User, Shield, Store, ArrowRight, CheckCircle, AlertCircle, LogIn, UserPlus, Key, Smartphone, Fingerprint, Globe, Zap, ShieldCheck, Heart, Star, Award, TrendingUp, BarChart3, Users, Package, ShoppingCart, CreditCard, Truck, FileText, Settings, Bell, Search, Menu, X, Home, Activity, Calendar, Filter, Download, Eye as EyeIcon, Edit, Trash2, Plus, ChevronRight, RefreshCw, Save, Copy, Share2, Link, ExternalLink, Bookmark, Tag, Hash, AtSign, Percent, Calculator, PieChart, LineChart, BarChart as BarChartIcon, AreaChart, ScatterChart, TrendingDown, Minus, PlusCircle, MinusCircle, ChevronDown, ChevronUp, ChevronLeft, MoreVertical, MoreHorizontal, Maximize2, Minimize2, RotateCw, RotateCcw, Move, GripVertical, GripHorizontal, Layers, Grid, List, Columns, Layout, Sidebar, PanelLeft, PanelRight, PanelTop, PanelBottom, Terminal, Code, Cpu, HardDrive, Wifi, Battery, Signal, Volume2, VolumeX, Play, Pause, Square, Circle, Triangle, Hexagon, Diamond, Sun, Moon, CloudRain, CloudSnow, CloudLightning, Wind, Thermometer, Droplet, Flame, Magnet, Compass, Navigation, Map, MapPin as MapPinIcon, Flag, MessageCircle, Send, Paperclip, PaperPlane, User as UserIcon, UserCheck, UserX, UserMinus, Users as UsersIcon, Crown, Gem, Coins, Wallet, CreditCard as CreditCardIcon, Banknote, Receipt, Invoice, Calculator as CalculatorIcon, Abacus, Ruler, PenTool, Brush, Palette, Type, Bold, Italic, Underline, Strikethrough, AlignLeft, AlignCenter, AlignRight, AlignJustify, Indent, Outdent, ListOrdered, ListUnordered, Check, CheckSquare, Square as SquareIcon, Radio, ToggleLeft, ToggleRight, Switch, Slider, Volume, Volume1, Headphones, Speaker, Mic2, MicOff, VideoOff, Video as VideoIcon, Camera as CameraIcon, CameraOff, Image as ImageIcon, ImageOff, FileText as FileTextIcon, FilePlus, FileMinus, FileCheck, FileX, FileSearch, FileArchive, FileCode, FileVideo, FileAudio, FileImage, FileDown, FileUp, FileInput, FileOutput, FileSymlink, FileDuplicate, FileCopy, FilePaste, FileCut, FileEdit, FileSave, FilePrint, FileDownload, FileUpload, FileLock, FileUnlock, FileWarning, FileQuestion, FileMinus as FileMinusIcon, FilePlus as FilePlusIcon, FileCheck as FileCheckIcon, FileX as FileXIcon, FileSearch as FileSearchIcon, FileArchive as FileArchiveIcon, FileCode as FileCodeIcon, FileVideo as FileVideoIcon, FileAudio as FileAudioIcon, FileImage as FileImageIcon, FileDown as FileDownIcon, FileUp as FileUpIcon, FileInput as FileInputIcon, FileOutput as FileOutputIcon, FileSymlink as FileSymlinkIcon, FileDuplicate as FileDuplicateIcon, FileCopy as FileCopyIcon, FilePaste as FilePasteIcon, FileCut as FileCutIcon, FileEdit as FileEditIcon, FileSave as FileSaveIcon, FilePrint as FilePrintIcon, FileDownload as FileDownloadIcon, FileUpload as FileUploadIcon, FileLock as FileLockIcon, FileUnlock as FileUnlockIcon, FileWarning as FileWarningIcon, FileQuestion as FileQuestionIcon } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone' | 'biometric'>('email');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to dashboard
      router.push('/dashboard');
    }, 2000);
  };

  const handleQuickLogin = (role: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern opacity-10"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse-slow"></div>
      <div className="absolute top-40 right-32 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-20 left-40 w-24 h-24 bg-white/10 rounded-full blur-xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-40 right-20 w-16 h-16 bg-white/5 rounded-full blur-lg animate-pulse-slow" style={{ animationDelay: '0.5s' }}></div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid-modern grid-cols-2-modern items-center gap-8">
          {/* Left Side - Login Form */}
          <div className="card-glass p-8 animate-fadeInUp">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Store className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
              <p className="text-white/80">Sign in to Market Master System</p>
            </div>

            {/* Login Method Tabs */}
            <div className="flex space-x-2 mb-6 bg-white/10 rounded-xl p-1">
              <button
                onClick={() => setLoginMethod('email')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
                  loginMethod === 'email' 
                    ? 'bg-white text-purple-600' 
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Mail className="w-4 h-4 inline mr-2" />
                Email
              </button>
              <button
                onClick={() => setLoginMethod('phone')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
                  loginMethod === 'phone' 
                    ? 'bg-white text-purple-600' 
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Smartphone className="w-4 h-4 inline mr-2" />
                Phone
              </button>
              <button
                onClick={() => setLoginMethod('biometric')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
                  loginMethod === 'biometric' 
                    ? 'bg-white text-purple-600' 
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Fingerprint className="w-4 h-4 inline mr-2" />
                Biometric
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {loginMethod === 'email' && (
                <>
                  <div className="form-group">
                    <label className="form-label text-white">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input-modern pl-10 bg-white/10 border-white/20 text-white placeholder-white/60"
                        placeholder="admin@marketmaster.ug"
                        required
                      />
                    </div>
                    {errors.email && (
                      <p className="form-error text-red-300">{errors.email}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label text-white">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input-modern pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder-white/60"
                        placeholder="Enter your password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="form-error text-red-300">{errors.password}</p>
                    )}
                  </div>
                </>
              )}

              {loginMethod === 'phone' && (
                <div className="form-group">
                  <label className="form-label text-white">Phone Number</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                    <input
                      type="tel"
                      className="input-modern pl-10 bg-white/10 border-white/20 text-white placeholder-white/60"
                      placeholder="+256 700 000 000"
                      required
                    />
                  </div>
                </div>
              )}

              {loginMethod === 'biometric' && (
                <div className="text-center py-8">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Fingerprint className="w-12 h-12 text-white" />
                  </div>
                  <p className="text-white/80 mb-4">Place your finger on the scanner</p>
                  <button
                    type="button"
                    className="btn-modern bg-white/20 text-white px-6 py-3 rounded-xl font-medium"
                  >
                    <Fingerprint className="w-5 h-5 inline mr-2" />
                    Scan Fingerprint
                  </button>
                </div>
              )}

              {loginMethod !== 'biometric' && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 text-white/80">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-sm">Remember me</span>
                  </label>
                  <button
                    type="button"
                    className="text-white/80 hover:text-white text-sm font-medium"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {loginMethod !== 'biometric' && (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-modern w-full bg-white text-purple-600 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <div className="loading-modern border-purple-600"></div>
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <LogIn className="w-5 h-5" />
                      <span>Sign In</span>
                    </>
                  )}
                </button>
              )}
            </form>

            <div className="mt-6 text-center">
              <p className="text-white/60 text-sm">
                Don't have an account?{' '}
                <button className="text-white font-medium hover:underline">
                  Contact Administrator
                </button>
              </p>
            </div>
          </div>

          {/* Right Side - Quick Access & Features */}
          <div className="space-y-6 animate-slideInLeft">
            {/* Quick Access */}
            <div className="card-glass p-6">
              <h2 className="text-xl font-bold text-white mb-4">Quick Access</h2>
              <div className="space-y-3">
                <button
                  onClick={() => handleQuickLogin('super-admin')}
                  className="w-full btn-modern bg-white/10 text-white p-4 rounded-xl flex items-center justify-between hover:bg-white/20"
                >
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5" />
                    <div className="text-left">
                      <p className="font-medium">Super Admin</p>
                      <p className="text-xs text-white/70">Full system access</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => handleQuickLogin('market-admin')}
                  className="w-full btn-modern bg-white/10 text-white p-4 rounded-xl flex items-center justify-between hover:bg-white/20"
                >
                  <div className="flex items-center space-x-3">
                    <Store className="w-5 h-5" />
                    <div className="text-left">
                      <p className="font-medium">Market Admin</p>
                      <p className="text-xs text-white/70">Market management</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => handleQuickLogin('vendor')}
                  className="w-full btn-modern bg-white/10 text-white p-4 rounded-xl flex items-center justify-between hover:bg-white/20"
                >
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5" />
                    <div className="text-left">
                      <p className="font-medium">Vendor Portal</p>
                      <p className="text-xs text-white/70">Vendor dashboard</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* System Features */}
            <div className="card-glass p-6">
              <h2 className="text-xl font-bold text-white mb-4">System Features</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-white/80 text-sm">Analytics</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-white/80 text-sm">Payments</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-white/80 text-sm">Inventory</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-white/80 text-sm">Users</p>
                </div>
              </div>
            </div>

            {/* Security Badge */}
            <div className="card-glass p-6">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-8 h-8 text-green-400" />
                <div>
                  <p className="text-white font-medium">Secure Login</p>
                  <p className="text-white/70 text-sm">256-bit SSL encryption</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}