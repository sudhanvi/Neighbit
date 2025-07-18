import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Landmark } from 'lucide-react';

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center gap-4">
        <Link href="/" className="flex items-center gap-2 text-foreground">
            <div className="bg-primary p-2 rounded-lg">
                <Landmark className="text-primary-foreground" />
            </div>
          <h1 className="text-xl font-bold">Neighbit</h1>
        </Link>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Create Account</CardTitle>
          <CardDescription>
            Enter your details below to create your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="Jane Doe" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">Phone Number</Label>
             <div className="flex items-center gap-2">
                <div className="flex h-10 w-16 items-center justify-center rounded-md border border-input bg-background px-3 py-2 text-sm text-muted-foreground">
                    +91
                </div>
                <Input id="phone" type="tel" placeholder="98765 43210" required className="flex-1" />
            </div>
          </div>
          <Button className="w-full">Create Account</Button>
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                    Or sign up with
                    </span>
                </div>
            </div>
            <Button variant="outline" className="w-full">
                Sign up with Email
            </Button>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/sign-in" className="font-medium text-primary hover:underline">
              Sign In
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
