import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  Tag,
  Percent,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";

const Cart: React.FC = () => {
  const { state, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discount: number;
  } | null>(null);
  const [promoError, setPromoError] = useState("");

  // Promo codes database
  const promoCodes = {
    WELCOME10: { discount: 10, minOrder: 1000 },
    SAVE15: { discount: 15, minOrder: 2000 },
    HEALTH20: { discount: 20, minOrder: 3000 },
    FIRST5: { discount: 5, minOrder: 500 },
  };

  const handleApplyPromo = () => {
    const code = promoCode.toUpperCase();
    const promo = promoCodes[code as keyof typeof promoCodes];

    if (!promo) {
      setPromoError("Invalid promo code");
      return;
    }

    const subtotalINR = state.total;
    if (subtotalINR < promo.minOrder) {
      setPromoError(`Minimum order of ₹${promo.minOrder} required`);
      return;
    }

    setAppliedPromo({ code, discount: promo.discount });
    setPromoError("");
    setPromoCode("");
  };

  const removePromo = () => {
    setAppliedPromo(null);
    setPromoError("");
  };

  if (state.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-6 max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h1 className="font-heading font-bold text-2xl text-foreground">
            Your Cart is Empty
          </h1>
          <p className="font-body text-muted-foreground">
            Looks like you haven't added any products to your cart yet.
          </p>
          <Link to="/">
            <Button size="lg" className="bg-primary hover:bg-primary-hover">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Calculate pricing in INR (prices are already in INR)
  const subtotalINR = state.total;
  const freeShippingThreshold = 1500; // ₹1500 for free shipping
  const shippingCostINR = subtotalINR >= freeShippingThreshold ? 0 : 99; // ₹99 shipping
  const discountAmount = appliedPromo
    ? (subtotalINR * appliedPromo.discount) / 100
    : 0;
  const discountedSubtotal = subtotalINR - discountAmount;
  const finalTotalINR = discountedSubtotal + shippingCostINR;

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-4 sm:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-8 space-y-4 sm:space-y-0">
        <div>
          <h1 className="font-heading font-bold text-3xl text-foreground">
            Shopping Cart
          </h1>
          <p className="font-body text-muted-foreground">
            {state.itemCount} {state.itemCount === 1 ? "item" : "items"} in your
            cart
          </p>
        </div>
        <Link to="/">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Continue Shopping
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gray-50 px-3 sm:px-6 py-3">
              <h2 className="font-semibold text-lg">
                Your Items ({state.items.length})
              </h2>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-200">
                {state.items.map((item) => (
                  <div key={item.id} className="p-3 sm:p-4">
                    <div className="flex items-start space-x-3 overflow-hidden">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <h3 className="font-semibold text-sm truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-gray-500 truncate">
                          {item.brand} • ₹{item.price.toLocaleString()} each
                        </p>

                        {/* Mobile: Quantity and Total in same row */}
                        <div className="flex items-center justify-between mt-2">
                          {/* Compact Quantity Controls */}
                          <div className="flex items-center space-x-1">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                              className="h-7 w-7 p-0 text-xs"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="font-medium text-sm min-w-[1.5rem] text-center">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="h-7 w-7 p-0 text-xs"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          {/* Price and Remove */}
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-black">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromCart(item.id)}
                              className="text-[#F9A245] hover:text-[#e8913d] hover:bg-orange-50 h-7 w-7 p-0"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Clear Cart */}
          <div className="flex justify-end">
            <Button
              variant="outline"
              onClick={clearCart}
              className="text-[#F9A245] hover:text-[#e8913d]"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear Cart
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle className="font-heading">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Promo Code Section */}
              <div className="border border-gray-200 rounded-lg p-4 bg-orange-50">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                  <Tag className="h-4 w-4 text-[#F9A245]" />
                  <span>Promo Code</span>
                </h3>

                {appliedPromo ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Percent className="h-4 w-4 text-green-600" />
                        <span className="font-medium text-green-800">
                          {appliedPromo.code}
                        </span>
                        <span className="text-sm text-green-600">
                          ({appliedPromo.discount}% off)
                        </span>
                      </div>
                      <button
                        onClick={removePromo}
                        className="text-[#F9A245] hover:text-[#e8913d] text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter promo code"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#F9A245] focus:border-[#F9A245]"
                      />
                      <Button
                        onClick={handleApplyPromo}
                        className="bg-[#F9A245] hover:bg-[#e8913d] text-white px-4"
                        size="sm"
                      >
                        Apply
                      </Button>
                    </div>
                    {promoError && (
                      <p className="text-xs text-[#F9A245] mt-2">{promoError}</p>
                    )}
                    <div className="mt-3 text-xs text-gray-600">
                      <p className="font-medium mb-1">Available codes:</p>
                      <div className="space-y-1">
                        <p>• WELCOME10 - 10% off (Min: ₹1000)</p>
                        <p>• SAVE15 - 15% off (Min: ₹2000)</p>
                        <p>• HEALTH20 - 20% off (Min: ₹3000)</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Subtotal ({state.itemCount} items)
                  </span>
                  <span className="font-medium text-black">₹{subtotalINR.toLocaleString()}</span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({appliedPromo.discount}% off)</span>
                    <span className="text-black">-₹{discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-black">
                    {shippingCostINR === 0 ? (
                      <span className="text-green-600 font-medium">FREE</span>
                    ) : (
                      `₹${shippingCostINR}`
                    )}
                  </span>
                </div>

                {subtotalINR < freeShippingThreshold && (
                  <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-200">
                    Add ₹{(freeShippingThreshold - subtotalINR).toLocaleString()} more
                    for free shipping!
                  </div>
                )}

                <Separator />

                <div className="flex justify-between">
                  <span className="font-semibold text-lg">Total</span>
                  <span className="font-bold text-xl text-black">
                    ₹{finalTotalINR.toLocaleString()}
                  </span>
                </div>

                <Link to="/checkout" className="block">
                  <Button
                    size="lg"
                    className="w-full bg-[#F9A245] hover:bg-[#e8913d] text-white"
                  >
                    Proceed to Checkout
                  </Button>
                </Link>

                <div className="text-center">
                  <Link
                    to="/"
                    className="text-primary hover:text-primary-hover font-medium"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Cart;
