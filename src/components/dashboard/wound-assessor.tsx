'use client';

import { assessWoundAndProvideFirstAid } from '@/ai/flows/wound-assessment-and-first-aid';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Lightbulb, Upload } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { Skeleton } from '../ui/skeleton';

export default function WoundAssessor() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [advice, setAdvice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: 'destructive',
          title: 'File too large',
          description: 'Please upload an image smaller than 4MB.',
        });
        return;
      }
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setAdvice(null); // Reset advice on new file
    }
  };

  const handleGetAdvice = async () => {
    if (!preview) {
      toast({
        variant: 'destructive',
        title: 'No image selected',
        description: 'Please upload an image of the wound first.',
      });
      return;
    }

    setIsLoading(true);
    setAdvice(null);
    try {
      const result = await assessWoundAndProvideFirstAid({
        woundPhotoDataUri: preview,
      });
      setAdvice(result.firstAidAdvice);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not get advice for the wound. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Get First Aid Advice</CardTitle>
        <CardDescription>Upload a photo of a non-critical wound for preliminary first aid advice. <strong>This is not a substitute for professional medical advice.</strong></CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {preview ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-md border">
            <Image src={preview} alt="Wound preview" fill className="object-contain" />
          </div>
        ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center rounded-md border-2 border-dashed">
                <Upload className="h-10 w-10 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Upload an image</p>
            </div>
        )}
        
        <div>
          <Label htmlFor="wound-picture" className="sr-only">Upload Wound Picture</Label>
          <Input id="wound-picture" type="file" accept="image/*" onChange={handleFileChange} />
        </div>
        
        {isLoading && (
            <div className="space-y-2 rounded-lg border p-4">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        )}

        {advice && (
          <div className="flex items-start gap-4 rounded-lg border border-accent/50 bg-accent/20 p-4">
            <Lightbulb className="h-6 w-6 flex-shrink-0 text-accent" />
            <div>
              <h4 className="font-semibold text-accent">First Aid Advice</h4>
              <p className="mt-1 text-sm text-foreground/80">{advice}</p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGetAdvice} disabled={!preview || isLoading} className="w-full">
          {isLoading ? 'Analyzing...' : 'Get Advice'}
        </Button>
      </CardFooter>
    </Card>
  );
}
