import { 
  Package, 
  Tag, 
  ShoppingCart, 
  Users, 
  TrendingUp, 
  DollarSign 
} from 'lucide-react';
import AdminLayout from '@/components/AdminLayout';
import FirebaseTest from '@/components/FirebaseTest';

const stats = [
  {
    title: 'Total Products',
    value: '1,234',
    change: '+12%',
    changeType: 'positive',
    icon: Package,
  },
  {
    title: 'Categories',
    value: '45',
    change: '+3%',
    changeType: 'positive',
    icon: Tag,
  },
  {
    title: 'Total Orders',
    value: '892',
    change: '+8%',
    changeType: 'positive',
    icon: ShoppingCart,
  },
  {
    title: 'Customers',
    value: '2,341',
    change: '+15%',
    changeType: 'positive',
    icon: Users,
  },
];

const recentOrders = [
  { id: '#1234', customer: 'John Doe', amount: '$120.00', status: 'Completed' },
  { id: '#1235', customer: 'Jane Smith', amount: '$85.50', status: 'Pending' },
  { id: '#1236', customer: 'Bob Johnson', amount: '$200.00', status: 'Processing' },
  { id: '#1237', customer: 'Alice Brown', amount: '$65.25', status: 'Completed' },
];

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Welcome to your Pick & Pay admin dashboard
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <stat.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <span className="ml-2 text-sm text-green-600 dark:text-green-400">
                  {stat.change} from last month
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Orders
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {order.id}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {order.customer}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {order.amount}
                      </p>
                      <span className={`
                        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${order.status === 'Completed' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                          : order.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                        }
                      `}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Quick Actions
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                  <div className="flex items-center">
                    <Package className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3" />
                    <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                      Add New Product
                    </span>
                  </div>
                  <span className="text-blue-600 dark:text-blue-400">→</span>
                </button>
                
                <button className="w-full flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                  <div className="flex items-center">
                    <Tag className="h-5 w-5 text-green-600 dark:text-green-400 mr-3" />
                    <span className="text-sm font-medium text-green-900 dark:text-green-100">
                      Create Category
                    </span>
                  </div>
                  <span className="text-green-600 dark:text-green-400">→</span>
                </button>
                
                <button className="w-full flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                  <div className="flex items-center">
                    <DollarSign className="h-5 w-5 text-purple-600 dark:text-purple-400 mr-3" />
                    <span className="text-sm font-medium text-purple-900 dark:text-purple-100">
                      View Analytics
                    </span>
                  </div>
                  <span className="text-purple-600 dark:text-purple-400">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Firebase Test */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Firebase Integration Test
            </h3>
          </div>
          <div className="p-6">
            <FirebaseTest />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
