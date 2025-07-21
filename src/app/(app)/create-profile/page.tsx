'use client';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Camera, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';

export default function CreateProfilePage() {
    const { user } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    
    // State for form inputs
    const [fullName, setFullName] = useState(user?.displayName || '');
    const [societyName, setSocietyName] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [pincode, setPincode] = useState('');
    const [flatNumber, setFlatNumber] = useState('');
    const [residencyType, setResidencyType] = useState('owner');
    
    // State for image preview
    const [imagePreview, setImagePreview] = useState<string | null>(user?.photoURL || null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            // Create a temporary URL for the selected image to show a preview
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        
        // In a real app, you would upload the selected image file (if any) to Firebase Storage,
        // get the download URL, and then save all profile data to Firestore.
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        console.log({ fullName, societyName, address, city, state, pincode, flatNumber, residencyType });
        
        toast({
            title: "Profile Created!",
            description: "Welcome to Neighbit! You're all set.",
        });

        localStorage.setItem('profileComplete', 'true');
        router.push('/dashboard');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-muted/40">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle className="text-2xl">Create Your Profile</CardTitle>
                    <CardDescription>
                        A few more details to get you started in your community.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                             <Label>Personal Details</Label>
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <Avatar className="h-20 w-20">
                                        <AvatarImage src={imagePreview ?? undefined} alt="Profile Picture" />
                                        <AvatarFallback>{fullName.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                                    </Avatar>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleImageChange}
                                        className="hidden"
                                        accept="image/png, image/jpeg"
                                    />
                                    <Button size="icon" type="button" onClick={handleAvatarClick} className="absolute bottom-0 right-0 h-7 w-7 rounded-full">
                                        <Camera className="h-4 w-4" />
                                    </Button>
                                </div>
                                <div className="grid gap-2 flex-1">
                                    <Label htmlFor="fullName">Full Name</Label>
                                    <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Jane Doe" required />
                                </div>
                            </div>
                        </div>
                        
                        <Separator/>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Society Details</Label>
                                <p className="text-xs text-muted-foreground">Search for your society or enter new details to register it.</p>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="societyName">Society / Building Name</Label>
                                <Input id="societyName" value={societyName} onChange={(e) => setSocietyName(e.target.value)} placeholder="e.g., Serene Gardens" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="address">Address Line</Label>
                                <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="e.g., 123 Green Valley" required />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="city">City</Label>
                                    <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Hyderabad" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="state">State</Label>
                                    <Input id="state" value={state} onChange={(e) => setState(e.target.value)} placeholder="Telangana" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pincode">Pincode</Label>
                                    <Input id="pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="500001" required />
                                </div>
                            </div>
                        </div>

                        <Separator/>

                        <div className="space-y-4">
                             <Label>Residence Details</Label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="flatNumber">Flat / House Number</Label>
                                    <Input id="flatNumber" value={flatNumber} onChange={(e) => setFlatNumber(e.target.value)} placeholder="e.g., A-502" required />
                                </div>
                                 <div className="grid gap-2">
                                    <Label>Residency Type</Label>
                                    <RadioGroup value={residencyType} onValueChange={setResidencyType} className="flex items-center gap-4 pt-2">
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="owner" id="owner" />
                                            <Label htmlFor="owner">Owner</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="tenant" id="tenant" />
                                            <Label htmlFor="tenant">Tenant</Label>
                                        </div>
                                    </RadioGroup>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Complete Profile
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
