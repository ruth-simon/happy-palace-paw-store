import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { useCartStore } from '@/stores/cartStore';
import { Minus, Plus, Trash2, ShoppingBag, PawPrint, ExternalLink, Loader2 } from 'lucide-react';

const CartSidebar = () => {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearCart, isLoading, isSyncing, getCheckoutUrl, syncCart } = useCartStore();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + parseFloat(item.price.amount) * item.quantity, 0);

  useEffect(() => {
    if (isOpen) syncCart();
  }, [isOpen, syncCart]);

  const handleCheckout = () => {
    const checkoutUrl = getCheckoutUrl();
    if (checkoutUrl) {
      window.open(checkoutUrl, '_blank');
      setIsOpen(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="flex w-full flex-col sm:max-w-md h-full">
        <SheetHeader className="flex-shrink-0 border-b border-border pb-4">
          <SheetTitle className="flex items-center gap-2 text-xl font-extrabold">
            <ShoppingBag className="h-5 w-5 text-primary" />
            Your Cart ({totalItems})
          </SheetTitle>
          <SheetDescription className="text-sm text-muted-foreground">
            Review your items before checkout
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <PawPrint className="h-16 w-16 text-muted-foreground/30" />
            <p className="text-lg font-bold text-muted-foreground">Your cart is empty</p>
            <p className="text-sm text-muted-foreground">Add some goodies for your furry friend!</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 min-h-0">
              <div className="space-y-3">
                {items.map((item) => {
                  const image = item.product.node.images?.edges?.[0]?.node;
                  return (
                    <div key={item.variantId} className="flex gap-3 rounded-xl bg-muted/50 p-3">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                        {image && (
                          <img src={image.url} alt={item.product.node.title} className="h-full w-full object-cover" />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <h4 className="text-sm font-bold text-foreground truncate">{item.product.node.title}</h4>
                          {item.selectedOptions.length > 0 && (
                            <p className="text-xs text-muted-foreground">{item.selectedOptions.map(o => o.value).join(' • ')}</p>
                          )}
                          <p className="text-sm font-extrabold text-primary">
                            {item.price.currencyCode} {parseFloat(item.price.amount).toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="rounded-lg border border-border p-1 transition-colors hover:bg-muted"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="rounded-lg border border-border p-1 transition-colors hover:bg-muted"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.variantId)}
                            className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex-shrink-0 border-t border-border pt-4 bg-background">
              <div className="mb-4 flex justify-between text-lg font-extrabold text-foreground">
                <span>Total</span>
                <span className="text-primary">
                  {items[0]?.price.currencyCode || 'USD'} {totalPrice.toFixed(2)}
                </span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={items.length === 0 || isLoading || isSyncing}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-bold text-primary-foreground shadow-lg transition-transform hover:scale-[1.02] disabled:opacity-50"
              >
                {isLoading || isSyncing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <ExternalLink className="h-4 w-4" />
                    Checkout with Shopify
                  </>
                )}
              </button>
              <button
                onClick={clearCart}
                className="mt-2 w-full rounded-full border border-border py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartSidebar;
