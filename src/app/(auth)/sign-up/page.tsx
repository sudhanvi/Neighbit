'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { auth } from '@/lib/firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from '@/context/AuthContext';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" /><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" /><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" /><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.319,44,30.021,44,24C44,22.659,43.862,21.35,43.611,20.083z" /></svg>
);

export default function SignUpPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [businessName, setBusinessName] = useState('');

    useEffect(() => {
    if (!authLoading && user) {
        const role = localStorage.getItem('userRole');
        router.push(role === 'vendor' ? '/vendor/dashboard' : '/dashboard');
    }
  }, [user, authLoading, router]);

  const handleGoogleSignUp = async (role: 'resident' | 'vendor') => {
    const provider = new GoogleAuthProvider();
    setLoading(true);
    try {
        await signInWithPopup(auth, provider);
        localStorage.setItem('userRole', role);
        toast({ title: 'Account Created!', description: 'Please complete your profile.' });
        router.push(role === 'resident' ? '/create-profile' : '/vendor/create-profile');
    } catch (error: any) {
        toast({ title: 'Error', description: `Failed to sign up with Google. ${error.message}`, variant: 'destructive' });
    } finally {
        setLoading(false);
    }
  };

  const handleVendorContinue = () => {
      if (!businessName) {
          toast({ title: 'Error', description: 'Please enter your business name.', variant: 'destructive'});
          return;
      }
      localStorage.setItem('userRole', 'vendor');
      router.push('/vendor/create-profile');
  }
  
  if (authLoading || user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
        <Link href="/" className="flex items-center gap-2 text-foreground">
            <Image src="/logo.png" alt="Neighbit Logo" width={32} height={32} />
            <h1 className="text-xl font-bold">Neighbit</h1>
        </Link>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Join Neighbit</CardTitle>
          <CardDescription>
            Create an account to connect with your community.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="resident">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="resident">I'm a Resident</TabsTrigger>
                    <TabsTrigger value="vendor">I'm a Vendor</TabsTrigger>
                </TabsList>
                <TabsContent value="resident" className="pt-4">
                    <div className="grid gap-4">
                        <Button variant="outline" className="w-full" onClick={() => handleGoogleSignUp('resident')} disabled={loading}>
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <GoogleIcon className="mr-2 h-4 w-4" />}
                            Sign Up with Google
                        </Button>
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                            <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-muted-foreground">Or</span></div>
                        </div>
                         <Button variant="outline" className="w-full" onClick={() => router.push('/sign-in')}>
                           Sign Up with Phone Number
                        </Button>
                    </div>
                </TabsContent>
                 <TabsContent value="vendor" className="pt-4">
                     <div className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="business-name">Business Name</Label>
                            <Input id="business-name" placeholder="e.g. Fresh Farms Daily" required value={businessName} onChange={(e) => setBusinessName(e.target.value)} />
                        </div>
                        <Button className="w-full" disabled={loading} onClick={handleVendorContinue}>Continue as Vendor</Button>
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                            <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-muted-foreground">Or</span></div>
                        </div>
                        <Button variant="outline" className="w-full" onClick={() => handleGoogleSignUp('vendor')} disabled={loading}>
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <GoogleIcon className="mr-2 h-4 w-4" />}
                            Sign Up with Google
                        </Button>
                     </div>
                </TabsContent>
            </Tabs>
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
