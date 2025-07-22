'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShieldAlert } from 'lucide-react';

const authors = ['Admin Office', 'Cultural Committee', 'Sports Committee', 'Security Team'];

export default function NewNoticePage() {
    const { user, profile, loading: authLoading } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        // Redirect if the user is not an admin
        if (!authLoading && profile?.role !== 'admin') {
            toast({ title: "Access Denied", description: "You do not have permission to post notices.", variant: "destructive" });
            router.push('/dashboard');
        }
    }, [profile, authLoading, router, toast]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!user || !profile) return;
        if (!author) {
            toast({ title: "Error", description: "Please select an author.", variant: "destructive"});
            return;
        }
        setLoading(true);
        try {
            const response = await fetch('/api/notices', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.uid, author, societyName: profile.societyName, title, content }),
            });
            if (!response.ok) throw new Error((await response.json()).error || 'Failed to publish notice');
            toast({ title: 'Notice Published!', description: 'Your notice is now visible to all residents.' });
            router.push('/notices');
        } catch (error: any) {
            toast({ title: "Error", description: error.message || "Could not publish the notice.", variant: "destructive"});
        } finally {
            setLoading(false);
        }
    };

    if (authLoading || profile?.role !== 'admin') {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <ShieldAlert className="h-12 w-12 text-destructive mb-4" />
                <h1 className="text-2xl font-bold">Access Denied</h1>
                <p className="text-muted-foreground">You must be an admin to access this page.</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Post a New Notice</CardTitle>
                    <CardDescription>Share an important update with all residents.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="grid gap-6">
                        <div className="grid gap-2"><Label htmlFor="title">Notice Title</Label><Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
                        <div className="grid gap-2"><Label htmlFor="author">Author / Committee</Label><Select onValueChange={setAuthor} required><SelectTrigger id="author"><SelectValue placeholder="Select an author" /></SelectTrigger><SelectContent>{authors.map(a => (<SelectItem key={a} value={a}>{a}</SelectItem>))}</SelectContent></Select></div>
                        <div className="grid gap-2"><Label htmlFor="content">Notice Content</Label><Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} required className="min-h-[150px]" /></div>
                    </CardContent>
                    <CardFooter><Button type="submit" className="w-full" disabled={loading}>{loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Publish Notice</Button></CardFooter>
                </form>
            </Card>
        </div>
    );
}
