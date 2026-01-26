import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Calendar,
  Users,
  UserPlus,
  DollarSign,
  Fuel,
  Banknote,         
  Archive,
  Tag,
  ClipboardList,
  FileText,
  Building,
  TrendingUp,
  Truck,
  ChartBar,
  Receipt,
  Calculator,
  Settings,
  User,
  Share2,
  LogOut,
} from 'lucide-react';

const Sidebar = () => {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const menuItemClasses = "flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition";
  const activeClasses = "bg-dodgerblue text-white"; // matches your .active_page style

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 overflow-y-auto">
      <div className="flex items-center justify-center h-16 bg-gray-800 border-b border-gray-700">
        <img src="/logo.png" alt="BR WINES" className="h-10" />
        <span className="ml-2 text-white text-lg font-medium">
          BR WINES <sub className="text-xs">EasyStock</sub>
        </span>
      </div>

      <nav className="mt-6">
        <ul className="space-y-1 px-3">
          {/* Dashboard */}
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => 
                `${menuItemClasses} ${isActive ? activeClasses : ''}`
              }
            >
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </NavLink>
          </li>

          {/* Stock */}
          <li>
            <button
              onClick={() => toggleMenu('stock')}
              className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition"
            >
              <div className="flex items-center gap-3">
                <Package size={20} />
                <span>Stock</span>
              </div>
              <ChevronRight className={`transition-transform ${openMenus.stock ? 'rotate-90' : ''}`} size={16} />
            </button>
            {openMenus.stock && (
              <ul className="ml-8 mt-1 space-y-1 border-l border-gray-700 pl-4">
                <li>
                  <NavLink to="/stock-take" className={menuItemClasses}>
                    <ShoppingCart size={18} />
                    <span>Stock Take</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/yesterday-stock-report" className={menuItemClasses}>
                    <Calendar size={18} />
                    <span>Stock Report</span>
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Customers */}
          <li>
            <button
              onClick={() => toggleMenu('customers')}
              className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition"
            >
              <div className="flex items-center gap-3">
                <Users size={20} />
                <span>Customers</span>
              </div>
              <ChevronRight className={`transition-transform ${openMenus.customers ? 'rotate-90' : ''}`} size={16} />
            </button>
            {openMenus.customers && (
              <ul className="ml-8 mt-1 space-y-1 border-l border-gray-700 pl-4">
                <li>
                  <NavLink to="/customers" className={menuItemClasses}>
                    <UserPlus size={18} />
                    <span>My Customers</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/customer-bills" className={menuItemClasses}>
                    <DollarSign size={18} />
                    <span>Customer Debts</span>
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Expenses */}
          <li>
            <NavLink to="/expenses" className={menuItemClasses}>
              <Fuel size={20} />
              <span>Expenses</span>
            </NavLink>
          </li>

          {/* Cashbox */}
          <li>
            <NavLink to="/cashbox" className={menuItemClasses}>
              <Banknote size={20} />
              <span>Cashbox</span>
            </NavLink>
          </li>

          {/* Inventory */}
          <li>
            <button
              onClick={() => toggleMenu('inventory')}
              className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition"
            >
              <div className="flex items-center gap-3">
                <Archive size={20} />
                <span>Inventory</span>
              </div>
              <ChevronRight className={`transition-transform ${openMenus.inventory ? 'rotate-90' : ''}`} size={16} />
            </button>
            {openMenus.inventory && (
              <ul className="ml-8 mt-1 space-y-1 border-l border-gray-700 pl-4">
                <li>
                  <NavLink to="/inventory-products-categories" className={menuItemClasses}>
                    <Tag size={18} />
                    <span>Product Categories</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/inventory-products" className={menuItemClasses}>
                    <ClipboardList size={18} />
                    <span>Products Price List</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/inventory-stock-adjustment" className={menuItemClasses}>
                    <Calendar size={18} />
                    <span>Stock Adjustment</span>
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Reports */}
          <li>
            <button
              onClick={() => toggleMenu('reports')}
              className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition"
            >
              <div className="flex items-center gap-3">
                <FileText size={20} />
                <span>Reports</span>
              </div>
              <ChevronRight className={`transition-transform ${openMenus.reports ? 'rotate-90' : ''}`} size={16} />
            </button>
            {openMenus.reports && (
              <ul className="ml-8 mt-1 space-y-1 border-l border-gray-700 pl-4">
                <li><NavLink to="/sales-report" className={menuItemClasses}><ChartBar size={18} /><span>Sales Report</span></NavLink></li>
                <li><NavLink to="/bills-report" className={menuItemClasses}><Receipt size={18} /><span>Customer Debts Report</span></NavLink></li>
                <li><NavLink to="/purchases-report" className={menuItemClasses}><Truck size={18} /><span>Purchases Report</span></NavLink></li>
                <li><NavLink to="/stock-report" className={menuItemClasses}><Package size={18} /><span>Stock Report</span></NavLink></li>
                <li><NavLink to="/expenses-report" className={menuItemClasses}><Fuel size={18} /><span>Expenses Report</span></NavLink></li>
                <li><NavLink to="/profit-and-loss-report" className={menuItemClasses}><Calculator size={18} /><span>Profit & Loss Report</span></NavLink></li>
                <li><NavLink to="/statement-of-account" className={menuItemClasses}><FileText size={18} /><span>Statement of Account</span></NavLink></li>
              </ul>
            )}
          </li>

          {/* Settings */}
          <li>
            <button
              onClick={() => toggleMenu('settings')}
              className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition"
            >
              <div className="flex items-center gap-3">
                <Settings size={20} />
                <span>Settings</span>
              </div>
              <ChevronRight className={`transition-transform ${openMenus.settings ? 'rotate-90' : ''}`} size={16} />
            </button>
            {openMenus.settings && (
              <ul className="ml-8 mt-1 space-y-1 border-l border-gray-700 pl-4">
                <li><NavLink to="/companies" className={menuItemClasses}><Building size={18} /><span>Companies</span></NavLink></li>
                <li><NavLink to="/my-shops" className={menuItemClasses}><Package size={18} /><span>My Shops</span></NavLink></li>
                <li><NavLink to="/system-users" className={menuItemClasses}><Users size={18} /><span>System Users</span></NavLink></li>
              </ul>
            )}
          </li>

          {/* Other Links */}
          <li><NavLink to="/account-profile" className={menuItemClasses}><User size={20} /><span>My Account Profile</span></NavLink></li>
          <li><NavLink to="/packages" className={menuItemClasses}><Package size={20} /><span>Our Packages</span></NavLink></li>
          <li>
            <a href="https://median.co/share/zejpmj#apk" target="_blank" rel="noopener noreferrer" className={menuItemClasses}>
              <Share2 size={20} />
              <span>Share Android App</span>
            </a>
          </li>
          <li>
            <NavLink
              to="/logout"
              onClick={() => localStorage.clear()}
              className={menuItemClasses}
            >
              <LogOut size={20} />
              <span>Logout</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

// Import ChevronRight at the top with other icons
import { ChevronRight } from 'lucide-react';

export default Sidebar;