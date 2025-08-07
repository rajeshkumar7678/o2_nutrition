import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Download, Truck, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const ThankYou: React.FC = () => {
  const orderNumber = 'NS-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString();

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto bg-secondary/20 rounded-full flex items-center justify-center">
          <CheckCircle className="h-12 w-12 text-secondary" />
        </div>

        {/* Thank You Message */}
        <div className="space-y-4">
          <h1 className="font-heading font-bold text-4xl text-foreground">
            Thank You for Your Order!
          </h1>
          <p className="font-body text-lg text-muted-foreground">
            Your order has been successfully placed and is being processed.
          </p>
        </div>

        {/* Order Details */}
        <Card>
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Order Number:</span>
                <p className="font-semibold">{orderNumber}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Order Date:</span>
                <p className="font-semibold">{new Date().toLocaleDateString()}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Estimated Delivery:</span>
                <p className="font-semibold">{estimatedDelivery}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Shipping Method:</span>
                <p className="font-semibold">Standard Shipping</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>What's Next?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Confirmation Email</h3>
                <p className="text-sm text-muted-foreground">
                  You'll receive an order confirmation email shortly.
                </p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Order Processing</h3>
                <p className="text-sm text-muted-foreground">
                  We'll prepare your order for shipping within 24 hours.
                </p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                  <Download className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Track Your Order</h3>
                <p className="text-sm text-muted-foreground">
                  You'll receive tracking information once shipped.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/track-order">
            <Button variant="outline" size="lg">
              Track Your Order
            </Button>
          </Link>
          <Link to="/">
            <Button size="lg" className="bg-primary hover:bg-primary-hover">
              Continue Shopping
            </Button>
          </Link>
        </div>

        {/* Support Info */}
        <div className="bg-muted/50 rounded-lg p-6 text-center">
          <h3 className="font-semibold mb-2">Need Help?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            If you have any questions about your order, feel free to contact our support team.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <Link to="/contact">
              <Button variant="outline" size="sm">
                Contact Support
              </Button>
            </Link>
            <a href="tel:+1-555-123-4567">
              <Button variant="outline" size="sm">
                Call: (555) 123-4567
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;