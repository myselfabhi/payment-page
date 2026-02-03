import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/app/components/ui/radio-group";
import { CreditCard, Smartphone, Building2, Wallet, ArrowLeft, QrCode } from "lucide-react";

export function PaymentModePage() {
  const navigate = useNavigate();
  const [paymentMode, setPaymentMode] = useState("card");
  const [upiOption, setUpiOption] = useState("app");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to success page instead of alert
    navigate("/payment-success");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/contact-details")}
              className="h-8 w-8"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>Select and fill in your payment details</CardDescription>
            </div>
          </div>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>Mode of Payment</Label>
              <RadioGroup value={paymentMode} onValueChange={setPaymentMode}>
                <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                    <CreditCard className="h-4 w-4" />
                    Credit/Debit Card
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="upi" id="upi" />
                  <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Smartphone className="h-4 w-4" />
                    UPI
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="netbanking" id="netbanking" />
                  <Label htmlFor="netbanking" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Building2 className="h-4 w-4" />
                    Net Banking
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="wallet" id="wallet" />
                  <Label htmlFor="wallet" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Wallet className="h-4 w-4" />
                    Wallets
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {paymentMode === "card" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input
                    id="cardName"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      maxLength={3}
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMode === "upi" && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <Label>Choose UPI Payment Method</Label>
                  <RadioGroup value={upiOption} onValueChange={setUpiOption}>
                    <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                      <RadioGroupItem value="app" id="upiApp" />
                      <Label htmlFor="upiApp" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Smartphone className="h-4 w-4" />
                        Pay by any UPI App
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                      <RadioGroupItem value="id" id="upiId" />
                      <Label htmlFor="upiId" className="flex items-center gap-2 cursor-pointer flex-1">
                        <QrCode className="h-4 w-4" />
                        Enter UPI ID
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {upiOption === "app" && (
                  <div className="space-y-3">
                    <Label>Select UPI App</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        className="flex items-center gap-3 border rounded-lg p-4 hover:bg-gray-50 hover:border-blue-500 transition-colors"
                        onClick={() => alert("Opening Google Pay...")}
                      >
                        <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center border">
                          <span className="text-xs font-semibold">GPay</span>
                        </div>
                        <span className="text-sm font-medium">Google Pay</span>
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-3 border rounded-lg p-4 hover:bg-gray-50 hover:border-purple-500 transition-colors"
                        onClick={() => alert("Opening PhonePe...")}
                      >
                        <div className="h-10 w-10 bg-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold text-white">Pe</span>
                        </div>
                        <span className="text-sm font-medium">PhonePe</span>
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-3 border rounded-lg p-4 hover:bg-gray-50 hover:border-blue-600 transition-colors"
                        onClick={() => alert("Opening Paytm...")}
                      >
                        <div className="h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold text-white">Pm</span>
                        </div>
                        <span className="text-sm font-medium">Paytm</span>
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-3 border rounded-lg p-4 hover:bg-gray-50 hover:border-orange-500 transition-colors"
                        onClick={() => alert("Opening BHIM...")}
                      >
                        <div className="h-10 w-10 bg-orange-500 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold text-white">B</span>
                        </div>
                        <span className="text-sm font-medium">BHIM</span>
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-3 border rounded-lg p-4 hover:bg-gray-50 hover:border-red-500 transition-colors"
                        onClick={() => alert("Opening Amazon Pay...")}
                      >
                        <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center border">
                          <span className="text-xs font-semibold">AP</span>
                        </div>
                        <span className="text-sm font-medium">Amazon Pay</span>
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-3 border rounded-lg p-4 hover:bg-gray-50 hover:border-red-600 transition-colors"
                        onClick={() => alert("Opening MobiKwik...")}
                      >
                        <div className="h-10 w-10 bg-red-600 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold text-white">MK</span>
                        </div>
                        <span className="text-sm font-medium">MobiKwik</span>
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      Click on your preferred UPI app to proceed with payment
                    </p>
                  </div>
                )}

                {upiOption === "id" && (
                  <div className="space-y-2">
                    <Label htmlFor="upiIdInput">Enter your UPI ID</Label>
                    <Input
                      id="upiIdInput"
                      placeholder="yourname@upi"
                      required
                    />
                    <p className="text-xs text-muted-foreground">Example: yourname@paytm, yourname@oksbi</p>
                  </div>
                )}
              </div>
            )}

            {paymentMode === "netbanking" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="bank">Select Bank</Label>
                  <select
                    id="bank"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    required
                  >
                    <option value="">Choose your bank</option>
                    <option value="sbi">State Bank of India</option>
                    <option value="hdfc">HDFC Bank</option>
                    <option value="icici">ICICI Bank</option>
                    <option value="axis">Axis Bank</option>
                    <option value="kotak">Kotak Mahindra Bank</option>
                  </select>
                </div>
              </div>
            )}

            {paymentMode === "wallet" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="walletProvider">Select Wallet</Label>
                  <select
                    id="walletProvider"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    required
                  >
                    <option value="">Choose your wallet</option>
                    <option value="paytm">Paytm</option>
                    <option value="phonepe">PhonePe</option>
                    <option value="googlepay">Google Pay</option>
                    <option value="amazonpay">Amazon Pay</option>
                    <option value="mobikwik">Mobikwik</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="walletNumber">Wallet Number / Mobile Number</Label>
                  <Input
                    id="walletNumber"
                    placeholder="Enter registered mobile number"
                    type="tel"
                    required
                  />
                </div>
              </div>
            )}

            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex justify-between">
                <span>Total Amount:</span>
                <span className="text-xl">₹6,468.00</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" size="lg">
              Confirm Payment
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}