import React, { useState } from 'react';
import { RefreshCw, Search, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Bill {
  id: string;
  hostName: string;
  tableNo: string;
  billNo: string;
  billAmount: number;
  eTime: string;
  paymentMethod: 'COD' | 'JazzCash' | 'EasyPaisa' | 'Card';
  status: 'pending' | 'paid' | 'cancelled';
}

const Bills = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('all');

  // Mock data for Dine in Pending Bills
  const dineInBills: Bill[] = [
    {
      id: '1',
      hostName: 'nadia',
      tableNo: '05-T',
      billNo: '39237',
      billAmount: 3395,
      eTime: '5:17:04 PM',
      paymentMethod: 'COD',
      status: 'pending'
    },
    {
      id: '2',
      hostName: 'nadia',
      tableNo: '03-T',
      billNo: '39239',
      billAmount: 1697,
      eTime: '5:11:28 PM',
      paymentMethod: 'JazzCash',
      status: 'pending'
    },
    {
      id: '3',
      hostName: 'nadia',
      tableNo: '09-T',
      billNo: '39238',
      billAmount: 2297,
      eTime: '5:07:30 PM',
      paymentMethod: 'EasyPaisa',
      status: 'pending'
    }
  ];

  // Mock data for Delivery & Takeaway Pending Bills
  const deliveryBills: Bill[] = [
    {
      id: '4',
      hostName: 'sanwal',
      tableNo: '',
      billNo: '39227',
      billAmount: 1096,
      eTime: '3:38:26 PM',
      paymentMethod: 'COD',
      status: 'pending'
    }
  ];

  const getPaymentMethodBadge = (method: string) => {
    const colors = {
      COD: 'bg-gray-500',
      JazzCash: 'bg-green-500',
      EasyPaisa: 'bg-blue-500',
      Card: 'bg-purple-500'
    };
    
    return (
      <Badge className={`${colors[method as keyof typeof colors]} text-white text-xs`}>
        {method}
      </Badge>
    );
  };

  const filteredDineInBills = dineInBills.filter(bill => 
    bill.hostName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bill.tableNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bill.billNo.includes(searchQuery)
  );

  const filteredDeliveryBills = deliveryBills.filter(bill => 
    bill.hostName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bill.billNo.includes(searchQuery)
  );

  return (
    <div className="min-h-screen w-[1000px] bg-gray-50 p-6">
      <div className="w-full mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Pending Bills Management</h1>
          <div className="flex items-center gap-4">
            <Select value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payment Methods</SelectItem>
                <SelectItem value="COD">Cash on Delivery</SelectItem>
                <SelectItem value="JazzCash">JazzCash</SelectItem>
                <SelectItem value="EasyPaisa">EasyPaisa</SelectItem>
                <SelectItem value="Card">Card Payment</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Dine in Pending Bills */}
        <Card className="shadow-lg">
          <CardHeader className="bg-blue-100/50 border-b">
            <CardTitle className="text-xl font-semibold text-blue-900">
              Dine in Pending Bills
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Host Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Table No
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Bill No
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Bill Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Payment Method
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      E-Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredDineInBills.map((bill) => (
                    <tr key={bill.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <ChevronRight className="w-4 h-4 text-gray-400 mr-2" />
                          <span className="text-sm font-medium text-gray-900">{bill.hostName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {bill.tableNo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {bill.billNo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        ₹{bill.billAmount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getPaymentMethodBadge(bill.paymentMethod)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {bill.eTime}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Button size="sm" variant="outline" className="mr-2">
                          View
                        </Button>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Mark Paid
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Delivery & Takeaway Pending Bills */}
        <Card className="shadow-lg">
          <CardHeader className="bg-red-100/50 border-b">
            <CardTitle className="text-xl font-semibold text-red-900">
              Delivery & Takeaway Pending Bills
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Host Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Table No
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Bill No
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Bill Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Payment Method
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      E-Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredDeliveryBills.map((bill) => (
                    <tr key={bill.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <ChevronRight className="w-4 h-4 text-gray-400 mr-2" />
                          <span className="text-sm font-medium text-gray-900">{bill.hostName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {bill.tableNo || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {bill.billNo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        ₹{bill.billAmount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getPaymentMethodBadge(bill.paymentMethod)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {bill.eTime}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Button size="sm" variant="outline" className="mr-2">
                          View
                        </Button>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Mark Paid
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Search Section */}
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Table No
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Enter table number or bill number..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex items-end">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Search
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Bills; 