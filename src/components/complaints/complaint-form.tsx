'use client';
import React, { useState, useEffect, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Badge } from '@/components/ui/badge';
import { useDebounce } from '@/hooks/use-debounce';
import { getComplaintCategories } from '@/app/actions/complaints';
import { Loader2, Wand2 } from 'lucide-react';
import type { Complaint } from '@/lib/types';

const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(20, 'Description must be at least 20 characters.'),
  category: z.string().min(1, 'Please select a category.'),
});

type ComplaintFormData = z.infer<typeof formSchema>;

type ComplaintFormProps = {
  onComplaintSubmit: (complaint: ComplaintFormData) => Promise<boolean>;
};

export function ComplaintForm({ onComplaintSubmit }: ComplaintFormProps) {
  const [isPending, startTransition] = useTransition();
  const [suggestedCategories, setSuggestedCategories] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ComplaintFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', description: '', category: '' },
  });

  const descriptionValue = form.watch('description');
  const debouncedDescription = useDebounce(descriptionValue, 1000);

  useEffect(() => {
    if (debouncedDescription && debouncedDescription.length > 10) {
      setIsSuggesting(true);
      startTransition(async () => {
        try {
          const result = await getComplaintCategories(debouncedDescription);
          setSuggestedCategories(result.categories);
        } catch (error) {
          console.error("AI suggestion failed:", error);
          setSuggestedCategories([]);
        } finally {
            setIsSuggesting(false);
        }
      });
    } else {
        setSuggestedCategories([]);
    }
  }, [debouncedDescription]);

  async function onSubmit(values: ComplaintFormData) {
    setIsSubmitting(true);
    const success = await onComplaintSubmit(values);
    if (success) {
        form.reset();
        setSuggestedCategories([]);
    }
    setIsSubmitting(false);
  }

  const selectCategory = (category: string) => {
    form.setValue('category', category, { shouldValidate: true });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log a New Complaint</CardTitle>
        <CardDescription>
          Describe your issue, and we'll get it to the right person.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Complaint Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Water Leakage in Bathroom" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Please provide as much detail as possible..."
                      className="resize-y min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <FormControl>
                    <Input placeholder="AI will suggest categories here..." {...field} readOnly className="italic bg-gray-100" />
                  </FormControl>
                   <div className="pt-2 flex flex-wrap gap-2 items-center min-h-[28px]">
                    {isSuggesting ? (
                      <Badge variant="secondary" className="gap-1.5">
                        <Loader2 className="h-3 w-3 animate-spin" />
                        AI is thinking...
                      </Badge>
                    ) : (
                      suggestedCategories.length > 0 && (
                        <>
                          <span className="text-sm text-muted-foreground mr-2 flex items-center gap-1.5"><Wand2 className="h-4 w-4" /> Suggestions:</span>
                          {suggestedCategories.map((cat) => (
                            <Badge
                              key={cat}
                              variant="outline"
                              onClick={() => selectCategory(cat)}
                              className="cursor-pointer hover:bg-accent"
                            >
                              {cat}
                            </Badge>
                          ))}
                        </>
                      )
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending || isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Complaint
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
