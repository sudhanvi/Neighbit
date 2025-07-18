import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const authors = ['Admin Office', 'Cultural Committee', 'Sports Committee', 'Security Team'];

export default function NewNoticePage() {
    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Post a New Notice</CardTitle>
                    <CardDescription>
                        Share an important update with all residents of the society.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Notice Title</Label>
                            <Input id="title" placeholder="e.g. Water Supply Disruption" required />
                        </div>

                         <div className="grid gap-2">
                            <Label htmlFor="author">Author / Committee</Label>
                             <Select>
                                <SelectTrigger id="author">
                                    <SelectValue placeholder="Select an author" />
                                </SelectTrigger>
                                <SelectContent>
                                    {authors.map(author => (
                                        <SelectItem key={author} value={author}>{author}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        
                        <div className="grid gap-2">
                            <Label htmlFor="content">Notice Content</Label>
                            <Textarea id="content" placeholder="Write the full notice details here..." required className="min-h-[150px]" />
                        </div>
                        
                        <Button type="submit" className="w-full">Publish Notice</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
