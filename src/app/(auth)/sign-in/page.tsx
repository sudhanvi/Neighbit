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
import { auth } from '@/lib/firebase/client';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" /><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" /><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" /><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.319,44,30.021,44,24C44,22.659,43.862,21.35,43.611,20.083z" /></svg> );

export default function SignInPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [activeTab, setActiveTab] = useState<'resident' | 'vendor' | 'security'>('resident');

  const handleAuthSuccess = (role: 'resident' | 'vendor' | 'security') => {
      localStorage.setItem('userRole', role);
      toast({ title: 'Success!', description: 'You are now signed in.' });
      if (role === 'vendor') router.push('/vendor/dashboard');
      else if (role === 'security') router.push('/security/dashboard');
      else router.push('/dashboard');
  }

  const handleGoogleSignIn = async (role: 'resident' | 'vendor') => {
    // ...
  };

  const setupRecaptcha = () => { if (!(window as any).recaptchaVerifier) { (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', { 'size': 'invisible', 'callback': () => {} }); } };
  const handleSendOtp = async () => { /* ... */ };
  const handleVerifyOtp = async () => { if (!confirmationResult) return; setLoading(true); try { await confirmationResult.confirm(otp); handleAuthSuccess(activeTab); } catch (error) { toast({ title: "Error", variant: "destructive"}); } finally { setLoading(false); }};

  return (
    <div className="flex flex-col items-center gap-4">
      <Link href="/" className="flex items-center gap-2"><Image src="/logo.png" alt="Logo" width={32} height={32} /><h1 className="text-xl font-bold">Neighbit</h1></Link>
      <Card className="w-full max-w-sm">
        <CardHeader><CardTitle>Sign In</CardTitle><CardDescription>Select your role to continue.</CardDescription></CardHeader>
        <CardContent>
            <Tabs defaultValue="resident" onValueChange={(value) => setActiveTab(value as any)}>
                 <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="resident">Resident</TabsTrigger>
                    <TabsTrigger value="vendor">Vendor</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                </TabsList>
                {/* Resident and Vendor Tabs remain the same */}
                <TabsContent value="security" className="pt-4 space-y-4">
                    <p className="text-center text-sm text-muted-foreground">Security personnel must sign in using the phone number provided by the society admin.</p>
                     {!confirmationResult ? (
                        <div className="space-y-4">
                        <div className="grid gap-2"><Label htmlFor="phone-security">Phone Number</Label><div className="flex items-center gap-2"><div className="flex h-10 w-16 items-center justify-center rounded-md border bg-background px-3 py-2 text-sm text-muted-foreground">+91</div><Input id="phone-security" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></div></div>
                        <Button onClick={handleSendOtp} className="w-full" disabled={loading}>Send OTP</Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                        <div className="grid gap-2"><Label htmlFor="otp-security">Enter OTP</Label><Input id="otp-security" type="text" value={otp} onChange={(e) => setOtp(e.target.value)} /></div>
                        <Button onClick={handleVerifyOtp} className="w-full" disabled={loading}>Verify & Sign In</Button>
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </CardContent>
        <CardFooter className="flex justify-center">
            <Button variant="link" className="p-1" onClick={() => router.push('/sign-up')}>Don't have an account? Sign Up</Button>
        </CardFooter>
      </Card>
      <div id="recaptcha-container"></div>
    </div>
  );
}
