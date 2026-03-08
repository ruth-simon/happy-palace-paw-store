import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { useCart } from '@/context/CartContext';
import { Minus, Plus, Trash2, ShoppingBag, PawPrint } from 'lucide-react';
import { toast } from 'sonner';

const CartSidebar = () => {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearCart, totalItems, totalPrice } = useCart();

  const handleCheckout = () => {
    toast.success('Checkout initiated!', { description: `${totalItems} items — $${totalPrice.toFixed(2)}` });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="border-b border-border pb-4">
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
            <div className="flex-1 space-y-3 overflow-y-auto py-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 rounded-xl bg-muted/50 p-3">
                  <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-cover" />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{item.name}</h4>
                      {item.size && <p className="text-xs text-muted-foreground">{item.size}</p>}
                      <p className="text-sm font-extrabold text-primary">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="rounded-lg border border-border p-1 transition-colors hover:bg-muted"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="rounded-lg border border-border p-1 transition-colors hover:bg-muted"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4">
              <div className="mb-2 flex justify-between text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-bold text-foreground">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="mb-2 flex justify-between text-sm text-muted-foreground">
                <span>Shipping</span>
                <span className="font-bold text-soft-green">{totalPrice >= 50 ? 'Free' : '$4.99'}</span>
              </div>
              <div className="mb-4 flex justify-between text-lg font-extrabold text-foreground">
                <span>Total</span>
                <span className="text-primary">${(totalPrice + (totalPrice >= 50 ? 0 : 4.99)).toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full rounded-full bg-primary py-3.5 font-bold text-primary-foreground shadow-lg transition-transform hover:scale-[1.02]"
              >
                Checkout — ${(totalPrice + (totalPrice >= 50 ? 0 : 4.99)).toFixed(2)}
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
