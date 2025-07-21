'use client';
import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Camera, Loader2, Pencil } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';

export default function ProfilePage() {
    const { user, profile } = useAuth();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [isEditingSociety, setIsEditingSociety] = useState(false);

    const [fullName, setFullName] = useState('');
    const [societyName, setSocietyName] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [pincode, setPincode] = useState('');
    const [flatNumber, setFlatNumber] = useState('');
    const [residencyType, setResidencyType] = useState('owner');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (profile) {
            setFullName(profile.fullName || user?.displayName || '');
            setSocietyName(profile.societyName || '');
            setFlatNumber(profile.flatNumber || '');
        }
         if (user) {
            setImagePreview(user.photoURL || null);
        }
    }, [user, profile]);


    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        toast({
            title: "Profile Updated!",
            description: "Your information has been successfully saved.",
        });
        
        setIsEditingSociety(false);
        setLoading(false);
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">My Profile</CardTitle>
                    <CardDescription>
                        View and update your personal and society details.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Avatar className="h-20 w-20">
                                    <AvatarImage src={imagePreview ?? undefined} alt="Profile Picture" />
                                    <AvatarFallback>{fullName?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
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
                                <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                            </div>
                        </div>

                        <Separator/>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <div className="space-y-1">
                                    <Label>Society Details</Label>
                                    <p className="text-xs text-muted-foreground">Need to change your society? Click the button.</p>
                                </div>
                                <Button type="button" variant="outline" size="sm" onClick={() => setIsEditingSociety(!isEditingSociety)}>
                                    <Pencil className="mr-2 h-3 w-3" />
                                    {isEditingSociety ? 'Cancel' : 'Change Society'}
                                </Button>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="societyName">Society / Building Name</Label>
                                <Input id="societyName" value={societyName} onChange={(e) => setSocietyName(e.target.value)} disabled={!isEditingSociety} />
                            </div>
                             <div className="grid gap-2">
                                <Label htmlFor="address">Address Line</Label>
                                <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} disabled={!isEditingSociety} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="city">City</Label>
                                    <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} disabled={!isEditingSociety} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="state">State</Label>
                                    <Input id="state" value={state} onChange={(e) => setState(e.target.value)} disabled={!isEditingSociety} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pincode">Pincode</Label>
                                    <Input id="pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} disabled={!isEditingSociety} />
                                </div>
                            </div>
                        </div>
                        
                        <Separator/>
                        
                         <div className="space-y-4">
                             <Label>Residence Details</Label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="flatNumber">Flat / House No.</Label>
                                    <Input id="flatNumber" value={flatNumber} onChange={(e) => setFlatNumber(e.target.value)} />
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
                    <CardFooter className="border-t pt-6">
                        <Button type="submit" className="w-full sm:w-auto" disabled={loading}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
