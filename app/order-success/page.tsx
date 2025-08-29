import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        <Card>
          <CardHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Order Placed Successfully!</CardTitle>
            <CardDescription>Thank you for your order. We'll start processing it right away.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Order Number</p>
              <p className="font-mono font-bold">#OMGS{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <p>• You will receive an email confirmation shortly</p>
              <p>• Your order will be processed within 2-3 business days</p>
              <p>• Estimated delivery: 5-7 business days</p>
            </div>

            <div className="flex gap-4 justify-center">
              <Button asChild>
                <Link href="/shop">Continue Shopping</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/orders">View Orders</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
