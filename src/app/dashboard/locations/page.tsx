import { Building, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const hospitals = [
  {
    name: 'City General Hospital',
    address: '123 Health St, Metropolis',
    phone: '555-123-4567',
    services: ['Emergency', 'Cardiology', 'Orthopedics']
  },
  {
    name: 'Northside Medical Center',
    address: '456 Wellness Ave, Gotham',
    phone: '555-987-6543',
    services: ['Dermatology', 'Pediatrics', 'Radiology']
  },
  {
    name: 'Oak Valley Clinic',
    address: '789 Cure Rd, Star City',
    phone: '555-456-7890',
    services: ['General Practice', 'Lab Services', 'Physical Therapy']
  },
];

export default function LocationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
            <h1 className="font-headline text-3xl font-bold">Affiliated Locations</h1>
            <p className="text-muted-foreground">Find affiliated hospitals and clinics near you for fast contact.</p>
        </div>
        <Button>
            <MapPin className="mr-2 h-4 w-4" />
            Find Nearest
        </Button>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Hospitals & Clinics</CardTitle>
            <CardDescription>Here is a list of our partner medical facilities.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Facility</TableHead>
                        <TableHead className="hidden md:table-cell">Services</TableHead>
                        <TableHead>Contact</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {hospitals.map((hospital) => (
                        <TableRow key={hospital.name}>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <div className="hidden sm:block">
                                        <Building className="h-6 w-6 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="font-bold">{hospital.name}</p>
                                        <p className="text-sm text-muted-foreground">{hospital.address}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">
                                <p>{hospital.services.join(', ')}</p>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Phone className="h-4 w-4" />
                                    <span>{hospital.phone}</span>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Map View</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex aspect-video w-full items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <p>Location-based map would be displayed here.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
