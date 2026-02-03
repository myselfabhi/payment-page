import { useNavigate } from "react-router";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";

export function CheckoutPage() {
  const navigate = useNavigate();

  const handleProceedToPay = () => {
    navigate("/payment-summary");
  };

  const handleClose = () => {
    // Handle close action
    window.history.back();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-5xl">
        <CardHeader>
          <CardTitle>Customer Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Customer Information Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Name</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Contact No.</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Address</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Email</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Proof Type</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Proof</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Uploaded File</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2 text-sm">Ashish Tiwari</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">9916645647</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">home</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">ashishtiwari19@gmail.com</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">pan</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">dqips5276m</td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      View
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Booking Information */}
          <div className="space-y-3">
            <h3 className="font-semibold">Booking Information</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Venue Name</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Venue Type</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">From Date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">To Date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Amount per Day</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-semibold text-cyan-600">Total Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 text-sm">Children's Arena</td>
                    <td className="border border-gray-300 px-4 py-2 text-sm">Auditorium in Ground Floor(A/c) b/w 8AM - 2 PM</td>
                    <td className="border border-gray-300 px-4 py-2 text-sm">04-03-2026</td>
                    <td className="border border-gray-300 px-4 py-2 text-sm">05-03-2026</td>
                    <td className="border border-gray-300 px-4 py-2 text-sm">71300</td>
                    <td className="border border-gray-300 px-4 py-2 text-sm">142600</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              onClick={handleClose}
              className="bg-amber-700 hover:bg-amber-800 text-white px-12"
              size="lg"
            >
              Close
            </Button>
            <Button
              onClick={handleProceedToPay}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-12 ml-auto rounded-4xl"
              size="lg"
            >
              Confirm Booking
            </Button>
          </div>

          {/* Note */}
          <div className="pt-2">
            <p className="text-sm text-red-600 italic">
              <span className="font-semibold not-italic">Note:</span> Electrical & other statutory charges should be separately borne by the applicant / customer
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
