import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Separator } from "@/app/components/ui/separator";
import { CheckCircle2, Download, Printer } from "lucide-react";

export function PaymentSuccessPage() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    if (countdown === 0) {
      navigate("/");
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, navigate]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert("Receipt download functionality would be implemented here");
  };

  const handleGoHome = () => {
    navigate("/");
  };

  const currentDate = new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 p-4 rounded-full">
              <CheckCircle2 className="h-16 w-16 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl text-green-600">Payment Successful!</CardTitle>
          <p className="text-muted-foreground mt-2">
            Your payment has been processed successfully
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Payment Receipt */}
          <div className="border rounded-lg p-6 space-y-4 bg-white">
            <div className="text-center border-b pb-4">
              <h2 className="text-xl font-semibold">Payment Receipt</h2>
              <p className="text-sm text-muted-foreground">Transaction Confirmation</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transaction ID:</span>
                <span className="font-medium">TXN{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date & Time:</span>
                <span className="font-medium">{currentDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order ID:</span>
                <span className="font-medium">#ORD-2024-001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment Method:</span>
                <span className="font-medium">Online Payment</span>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h3 className="font-semibold">Customer Details</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Name:</span>
                  <p className="font-medium">Ashish Tiwari</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Contact:</span>
                  <p className="font-medium">9916645647</p>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Email:</span>
                  <p className="font-medium">ashishtiwari19@gmail.com</p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h3 className="font-semibold">Booking Details</h3>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Venue:</span>
                  <span className="font-medium">Children's Arena</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Venue Type:</span>
                  <span className="font-medium">Auditorium in Ground Floor(A/c)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">From Date:</span>
                  <span className="font-medium">04-03-2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">To Date:</span>
                  <span className="font-medium">05-03-2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount per Day:</span>
                  <span className="font-medium">₹71,300.00</span>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal:</span>
                <span>₹1,42,600.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (GST 18%):</span>
                <span>₹25,668.00</span>
              </div>
              <div className="flex justify-between text-lg pt-2 border-t">
                <span className="font-semibold">Total Paid:</span>
                <span className="font-semibold text-green-600">₹1,68,268.00</span>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
              <p className="font-semibold">Payment Status: Confirmed</p>
              <p className="text-xs mt-1">A confirmation email has been sent to your registered email address.</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handlePrint}
              className="flex-1"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button
              variant="outline"
              onClick={handleDownload}
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button
              onClick={handleGoHome}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              Done
            </Button>
          </div>

          {/* Auto-redirect message */}
          <p className="text-center text-sm text-muted-foreground">
            Redirecting to home page in <span className="font-semibold text-green-600">{countdown}</span> seconds...
          </p>
        </CardContent>
      </Card>
    </div>
  );
}