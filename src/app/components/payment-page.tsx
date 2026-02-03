import { useNavigate } from "react-router";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Separator } from "@/app/components/ui/separator";
import { ArrowLeft } from "lucide-react";

export function PaymentPage() {
  const navigate = useNavigate();

  const handlePayNow = () => {
    navigate("/contact-details");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="h-8 w-8"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <CardTitle>Payment Summary</CardTitle>
              <CardDescription>Review your order details before proceeding</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Order ID:</span>
              <span className="font-medium">#ORD-2024-001</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Merchant:</span>
              <span className="font-medium">Sample Store</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Product A</span>
              <span>₹2,100.00</span>
            </div>
            <div className="flex justify-between">
              <span>Product B</span>
              <span>₹1,260.00</span>
            </div>
            <div className="flex justify-between">
              <span>Product C</span>
              <span>₹2,520.00</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal:</span>
              <span>₹5,880.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax (10%):</span>
              <span>₹588.00</span>
            </div>
            <div className="flex justify-between text-lg">
              <span>Total:</span>
              <span>₹6,468.00</span>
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