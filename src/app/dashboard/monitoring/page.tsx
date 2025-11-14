'use client';

import { BarChart, Bed, Flame, Footprints, HeartPulse, LineChart, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, CartesianGrid, Line, XAxis, YAxis, ComposedChart } from 'recharts';

const chartData = [
  { date: '2024-05-01', heartRate: 72, steps: 8234, sleep: 450 },
  { date: '2024-05-02', heartRate: 75, steps: 9845, sleep: 420 },
  { date: '2024-05-03', heartRate: 68, steps: 12034, sleep: 480 },
  { date: '2024-05-04', heartRate: 78, steps: 7563, sleep: 400 },
  { date: '2024-05-05', heartRate: 70, steps: 10021, sleep: 460 },
  { date: '2024-05-06', heartRate: 74, steps: 11293, sleep: 440 },
  { date: '2024-05-07', heartRate: 71, steps: 9456, sleep: 470 },
];

const chartConfig = {
  heartRate: {
    label: 'Heart Rate',
    color: 'hsl(var(--chart-1))',
    icon: HeartPulse,
  },
  steps: {
    label: 'Steps',
    color: 'hsl(var(--chart-2))',
    icon: Footprints,
  },
  sleep: {
    label: 'Sleep (minutes)',
    color: 'hsl(var(--chart-3))',
    icon: Bed,
  },
} satisfies ChartConfig;

const googleFitData = [
    { icon: Footprints, label: 'Steps Today', value: '8,452', goal: '10,000' },
    { icon: Flame, label: 'Calories Burned', value: '320', goal: '500' },
    { icon: TrendingUp, label: 'Active Minutes', value: '45', goal: '60' },
];

export default function MonitoringPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold">Health Monitoring</h1>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Activity Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[400px] w-full">
            <ComposedChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
              />
              <YAxis yAxisId="left" stroke="hsl(var(--chart-1))" />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-2))" />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Line
                yAxisId="left"
                dataKey="heartRate"
                type="natural"
                stroke="var(--color-heartRate)"
                strokeWidth={2}
                dot={{ fill: 'var(--color-heartRate)' }}
                activeDot={{ r: 6 }}
              />
              <Bar yAxisId="right" dataKey="steps" fill="var(--color-steps)" radius={4} />
            </ComposedChart>
          </ChartContainer>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Sleep Analysis</CardTitle>
            <Bed className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <BarChart data={chartData} margin={{ top: 20 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v) => new Date(v).getDate().toString()} />
                <YAxis dataKey="sleep" hide />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="sleep" fill="var(--color-sleep)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Google Fit Sync</CardTitle>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M12.0002 12.0002L12.0002 0L2.83105 2.83105L12.0002 12.0002Z"/>
                  <path fill="#34A853" d="M12.0002 12.0002L21.1693 2.83105L21.1693 14.8299L12.0002 12.0002Z"/>
                  <path fill="#FBBC05" d="M12.0002 12.0002L21.1693 21.1693L14.8299 21.1693L12.0002 12.0002Z"/>
                  <path fill="#EA4335" d="M12.0002 12.0002L2.83105 21.1693L12.0002 12.0002Z"/>
                </svg>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
                {googleFitData.map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                                <item.icon className="h-5 w-5 text-primary" />
                            </div>
                            <span className="font-medium">{item.label}</span>
                        </div>
                        <div className="text-right">
                           <p className="font-semibold text-lg">{item.value}</p>
                           <p className="text-xs text-muted-foreground">Goal: {item.goal}</p>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
