'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useUser, UserSchema } from '@/context/user-context';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

type UserFormValues = z.infer<typeof UserSchema>;

export default function ProfilePage() {
  const { user, setUser } = useUser();
  const { toast } = useToast();

  const form = useForm<UserFormValues>({
    resolver: zodResolver(UserSchema),
    defaultValues: user || {
        name: '',
        gender: undefined,
        age: '' as unknown as number,
        heightCm: '' as unknown as number,
        weightKg: '' as unknown as number,
        demographic: '',
        existingHealthIssues: '',
    },
  });

  useEffect(() => {
    if(user) {
        form.reset(user);
    }
  }, [user, form]);


  function onSubmit(data: UserFormValues) {
    setUser(data);
    toast({
      title: 'Profile Updated',
      description: 'Your health profile has been saved successfully.',
    });
  }
  
  if (!user) return null;

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold">Your Profile</h1>
      <p className="text-muted-foreground">Manage your personal and health information.</p>

      <Card>
        <CardHeader>
          <CardTitle>Edit Your Details</CardTitle>
          <CardDescription>Keep your information up to date for the best personalized experience.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="30" {...field} value={field.value ?? ''} onChange={e => field.onChange(e.target.value === '' ? '' : parseInt(e.target.value, 10))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="heightCm"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height (cm)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="175" {...field} value={field.value ?? ''} onChange={e => field.onChange(e.target.value === '' ? '' : parseInt(e.target.value, 10))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weightKg"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="70" {...field} value={field.value ?? ''} onChange={e => field.onChange(e.target.value === '' ? '' : parseInt(e.target.value, 10))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="demographic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Demographic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Urban, Office Worker" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="existingHealthIssues"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Existing Health Issues (optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Asthma, Hypertension" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full sm:w-auto">
                Save Changes
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
