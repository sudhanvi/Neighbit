'use client';
import { useCart } from '@/context/CartContext';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import apiClient from '@/lib/api-client';
import { useRouter } from 'next/navigation';

export default function CartPage() {
    const { cart, itemCount } = useCart();
    const { toast } = useToast();
    const router = useRouter();

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleCheckout = async () => {
        try {
            await apiClient.post('/api/transactions', { items: cart });
            toast({
                title: "Order Placed!",
                description: "Your order has been sent to the vendor."
            });
            // In a real app, you would clear the cart here.
            router.push('/marketplace');
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Your Shopping Cart</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader><TableRow><TableHead>Item</TableHead><TableHead>Quantity</TableHead><TableHead>Price</TableHead><TableHead>Total</TableHead></TableRow></TableHeader>
                        <TableBody>
                        {cart.map(item => (
                            <TableRow key={item.id}>
                                <TableCell>{item.name}</TableCell>
                                <TableCell>{item.quantity}</TableCell>
                                <TableCell>?{item.price.toFixed(2)}</TableCell>
                                <TableCell>?{(item.price * item.quantity).toFixed(2)}</TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                </CardContent>
                <CardFooter className="flex flex-col items-end gap-4">
                    <div className="text-2xl font-bold">
                        Grand Total: ?{total.toFixed(2)}
                    </div>
                    <Button size="lg" onClick={handleCheckout} disabled={itemCount === 0}>
                        Proceed to Checkout
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
