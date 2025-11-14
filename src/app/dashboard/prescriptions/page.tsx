import { Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const prescriptions = [
  {
    id: 'pre1',
    doctor: 'Dr. Evelyn Reed',
    date: '2024-05-20',
    status: 'Active',
    medications: [
      { name: 'Lisinopril', dosage: '10mg', frequency: 'Once a day' },
      { name: 'Aspirin', dosage: '81mg', frequency: 'Once a day' },
    ],
  },
  {
    id: 'pre2',
    doctor: 'Dr. Marcus Chen',
    date: '2024-04-15',
    status: 'Expired',
    medications: [
      { name: 'Hydrocortisone Cream', dosage: '1%', frequency: 'Twice a day' },
    ],
  },
  {
    id: 'pre3',
    doctor: 'Dr. Ben Carter',
    date: '2024-05-01',
    status: 'Active',
    medications: [
      { name: 'Amoxicillin', dosage: '500mg', frequency: 'Three times a day for 7 days' },
      { name: 'Ibuprofen', dosage: '200mg', frequency: 'As needed for pain' },
    ],
  },
];

export default function PrescriptionsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold">Your Prescriptions</h1>
      <p className="text-muted-foreground">
        Access and manage all your prescriptions from your doctors.
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        {prescriptions.map((prescription) => (
          <Card key={prescription.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Prescription from {prescription.doctor}</CardTitle>
                <Badge variant={prescription.status === 'Active' ? 'default' : 'outline'}>
                  {prescription.status}
                </Badge>
              </div>
              <CardDescription>Issued on: {new Date(prescription.date).toLocaleDateString()}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-4">
                {prescription.medications.map((med, index) => (
                  <li key={med.name}>
                    <div className="flex justify-between">
                      <p className="font-semibold">{med.name}</p>
                      <p className="text-sm text-muted-foreground">{med.dosage}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{med.frequency}</p>
                    {index < prescription.medications.length - 1 && <Separator className="mt-4" />}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" /> Download PDF
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
