import { useNavigate } from "react-router";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card";
import { ShoppingCart } from "lucide-react";

export function StartPage() {
  const navigate = useNavigate();

  const handlePayNow = () => {
    navigate("/payment-summary");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-600 p-4 rounded-full">
              <ShoppingCart className="h-12 w-12 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">Welcome to Checkout</CardTitle>
          <CardDescription>Complete your purchase securely</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Your Cart Total</p>
            <p className="text-4xl">₹6,468.00</p>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
              <span>Secure payment gateway</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
              <span>Multiple payment options</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
              <span>Fast & easy checkout</span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handlePayNow} className="w-full" size="lg">
            Pay Now
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
