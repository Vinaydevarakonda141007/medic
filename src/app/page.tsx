'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { HeartPulse } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

import { VitalPulseIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useUser, UserSchema } from '@/context/user-context';

type UserFormValues = z.infer<typeof UserSchema>;

export default function EnrollmentPage() {
  const router = useRouter();
  const { user, setUser, isLoading } = useUser();
  const { toast } = useToast();

  const form = useForm<UserFormValues>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      name: '',
      gender: undefined,
      heightCm: '' as unknown as number,
      weightKg: '' as unknown as number,
      age: '' as unknown as number,
      demographic: '',
      existingHealthIssues: '',
    },
  });

  useEffect(() => {
    if (!isLoading && user) {
      router.push('/dashboard');
    }
  }, [user, router, isLoading]);

  function onSubmit(data: UserFormValues) {
    setUser(data);
    toast({
      title: 'Enrollment Successful!',
      description: `Welcome to VitalPulse, ${data.name}.`,
    });
    router.push('/dashboard');
  }

  if (isLoading || user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <HeartPulse className="h-12 w-12 animate-ping text-primary" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <div className="relative hidden flex-1 items-center justify-center bg-primary/10 lg:flex">
        <Image
          src="https://picsum.photos/seed/health/1200/1800"
          alt="Healthy lifestyle"
          fill
          className="object-cover"
          data-ai-hint="health fitness"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-primary/20" />
        <div className="relative z-10 max-w-md space-y-4 p-8 text-primary-foreground">
          <VitalPulseIcon className="h-16 w-16" />
          <h1 className="font-headline text-5xl font-bold">Welcome to VitalPulse</h1>
          <p className="text-lg text-primary-foreground/90">Your partner in proactive health management. Enroll today to get personalized health insights and take control of your well-being.</p>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center p-4 lg:p-8">
        <Card className="w-full max-w-lg shadow-2xl">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Create Your Health Profile</CardTitle>
            <CardDescription>Enter your details to get a personalized experience.</CardDescription>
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
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                <Button type="submit" className="w-full" size="lg">
                  Start My Health Journey
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
