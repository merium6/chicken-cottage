import React, { useState } from "react";
import { Calendar, User, Phone, MapPin, Hash, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const BillDetailsForm: React.FC = () => {
  const [billNo, setBillNo] = useState("39240");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-GB"));
  const [billType, setBillType] = useState("DINE IN");
  const [customerName, setCustomerName] = useState("");
  // const [tableNo, setTableNo] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [address, setAddress] = useState("");

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-8 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bill Details Section */}
          <Card className="border-2 border-blue-100 bg-blue-100/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-blue-900 flex items-center gap-2">
                <Hash className="w-4 h-4" />
                Bill Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Bill No
                  </label>
                  <Input
                    value={billNo}
                    onChange={(e) => setBillNo(e.target.value)}
                    className="text-sm h-8 bg-white border-blue-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Date
                  </label>
                  <Input
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="text-sm h-8 bg-white border-blue-200 text-red-600 font-medium"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Type
                </label>
                <Select value={billType} onValueChange={setBillType}>
                  <SelectTrigger className="text-sm h-8 bg-white border-blue-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DINE IN">DINE IN</SelectItem>
                    <SelectItem value="DELIVERY">DELIVERY</SelectItem>
                    <SelectItem value="TAKEAWAY">TAKEAWAY</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Clock className="w-3 h-3" />
                <span>{getCurrentTime()}</span>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Section */}
          <Card className="border-2 border-red-200 bg-red-100/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-red-900 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Delivery
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Mob No
                </label>
                <div className="flex gap-2">
                  <Input
                    value={mobileNo}
                    onChange={(e) => setMobileNo(e.target.value)}
                    placeholder="Enter mobile number"
                    className="text-sm h-8 bg-white border-red-300 flex-1"
                  />
                  <Button size="sm" variant="outline" className="h-8 px-2">
                    <Phone className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Customer
                </label>
                <Input
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter customer name"
                  className="text-sm h-8 bg-white border-red-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Address
                </label>
                <Input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter delivery address"
                  className="text-sm h-8 bg-white border-red-300"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <Badge
              variant="outline"
              className="bg-red-50 text-red-700 border-red-200"
            >
              Pending Bills: 3
            </Badge>
            <Badge
              variant="outline"
              className="bg-green-50 text-green-700 border-green-200"
            >
              Today's Sales: ₹12,450
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="text-xs">
              Clear Form
            </Button>
            <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
              Save Bill
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillDetailsForm;
