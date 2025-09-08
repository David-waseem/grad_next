'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  Tag, 
  Users, 
  Settings, 
  ChevronDown,
  ShoppingCart,
  BarChart3
} from 'lucide-react';
import { clsx } from 'clsx';

interface MenuItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    title: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    title: 'Products',
    href: '/admin/products',
    icon: Package,
    children: [
      { title: 'All Products', href: '/admin/products', icon: Package },
      { title: 'Add Product', href: '/admin/products/add', icon: Package },
      { title: 'Categories', href: '/admin/products/categories', icon: Tag },
    ],
  },
  {
    title: 'Categories',
    href: '/admin/categories',
    icon: Tag,
    children: [
      { title: 'All Categories', href: '/admin/categories', icon: Tag },
      { title: 'Add Category', href: '/admin/categories/add', icon: Tag },
    ],
  },
  {
    title: 'Orders',
    href: '/admin/orders',
    icon: ShoppingCart,
  },
  {
    title: 'Customers',
    href: '/admin/customers',
    icon: Users,
  },
  {
    title: 'Analytics',
    href: '/admin/analytics',
    icon: BarChart3,
  },
  {
    title: 'Settings',
    href: '/admin/settings',
    icon: Settings,
  },
];

export default function Sidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const pathname = usePathname();

  const toggleExpanded = (title: string) => {
    setExpandedItems(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const isActive = (href: string) => pathname === href;

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.title);
    const active = isActive(item.href);

    return (
      <div key={item.href}>
        <Link
          href={item.href}
          className={clsx(
            'flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors',
            'hover:bg-gray-100 dark:hover:bg-gray-800',
            level > 0 && 'ml-6',
            active && 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
            !active && 'text-gray-700 dark:text-gray-300'
          )}
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.title);
            }
          }}
        >
          <item.icon className={clsx(
            'h-5 w-5',
            active && 'text-blue-600 dark:text-blue-400'
          )} />
          <span className="flex-1">{item.title}</span>
          {hasChildren && (
            <ChevronDown 
              className={clsx(
                'h-4 w-4 transition-transform',
                isExpanded && 'rotate-180'
              )} 
            />
          )}
        </Link>
        
        {hasChildren && isExpanded && (
          <div className="mt-1">
            {item.children!.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Pick & Pay Admin
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map(item => renderMenuItem(item))}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">A</span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              Admin User
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              admin@pickandpay.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
