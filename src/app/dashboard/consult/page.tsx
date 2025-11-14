import { Phone, Video } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const doctors = [
  {
    id: 'doc1',
    name: 'Dr. Evelyn Reed',
    specialty: 'Cardiologist',
    availability: 'Available Today',
    rating: 4.9,
    reviews: 124,
  },
  {
    id: 'doc2',
    name: 'Dr. Marcus Chen',
    specialty: 'Dermatologist',
    availability: 'Available Tomorrow',
    rating: 4.8,
    reviews: 98,
  },
  {
    id: 'doc3',
    name: 'Dr. Sofia Garcia',
    specialty: 'Pediatrician',
    availability: 'Available Today',
    rating: 5.0,
    reviews: 210,
  },
  {
    id: 'doc4',
    name: 'Dr. Ben Carter',
    specialty: 'General Physician',
    availability: 'Next week',
    rating: 4.7,
    reviews: 150,
  },
];

export default function ConsultPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold">Consult a Doctor</h1>
      <p className="text-muted-foreground">Find and book appointments with our affiliated medical professionals.</p>
      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {doctors.map((doctor) => {
          const image = PlaceHolderImages.find(img => img.id === doctor.id);
          return (
            <Card key={doctor.id} className="flex flex-col">
              <CardHeader className="items-center">
                <Image
                  src={image?.imageUrl || ''}
                  alt={`Dr. ${doctor.name}`}
                  width={100}
                  height={100}
                  className="rounded-full border-4 border-primary/20"
                  data-ai-hint={image?.imageHint || ''}
                />
                <CardTitle className="text-center">{doctor.name}</CardTitle>
                <CardDescription>{doctor.specialty}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <Badge 
                  variant={doctor.availability === 'Available Today' ? 'default' : 'secondary'}
                  className={doctor.availability === 'Available Today' ? 'bg-accent text-accent-foreground' : ''}
                >
                  {doctor.availability}
                </Badge>
                <div className="mt-4 flex items-center justify-center gap-1 text-sm text-muted-foreground">
                    <span className="font-bold text-amber-500">★</span> {doctor.rating} ({doctor.reviews} reviews)
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <Button className="w-full">
                  <Video className="mr-2 h-4 w-4" /> Book Video Call
                </Button>
                <Button variant="secondary" className="w-full">
                  <Phone className="mr-2 h-4 w-4" /> Book Phone Call
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
