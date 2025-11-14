'use client';

import { Bell, Droplets, Heart, Scale, ShieldCheck, Zap } from 'lucide-react';
import PersonalizedInsights from '@/components/dashboard/personalized-insights';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useUser } from '@/context/user-context';

export default function DashboardPage() {
  const { user } = useUser();

  const medicationReminders = [
    { time: '08:00 AM', name: 'Vitamin D', dose: '1 tablet' },
    { time: '09:00 PM', name: 'Metformin', dose: '500mg' },
  ];

  const maleHealthFocus = [
    { icon: Heart, title: 'Cardiovascular Health', description: 'Monitor blood pressure and cholesterol levels.' },
    { icon: ShieldCheck, title: 'Prostate Health', description: 'Regular check-ups are recommended after 50.' },
    { icon: Scale, title: 'Healthy Weight', description: 'Maintain a balanced diet and active lifestyle.' },
  ];

  const femaleHealthFocus = [
    { icon: Droplets, title: 'Hormonal Balance', description: 'Track menstrual cycles and consult on irregularities.' },
    { icon: Heart, title: 'Bone Density', description: 'Ensure adequate calcium and vitamin D intake.' },
    { icon: Zap, title: 'Metabolic Health', description: 'Focus on balanced nutrition and regular exercise.' },
  ];

  const healthFocus = user?.gender === 'male' ? maleHealthFocus : femaleHealthFocus;

  if (!user) return null;

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold text-foreground">Welcome back, {user.name}!</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Personalized Health Insights</CardTitle>
            <Zap className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <PersonalizedInsights />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Medication Reminders</CardTitle>
            <Bell className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {medicationReminders.map((reminder) => (
                <li key={reminder.name} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{reminder.name}</p>
                    <p className="text-sm text-muted-foreground">{reminder.dose}</p>
                  </div>
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    {reminder.time}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {user.gender === 'male' ? "Men's" : "Women's"} Health Focus
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {healthFocus.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
