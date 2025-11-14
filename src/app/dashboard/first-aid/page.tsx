import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import WoundAssessor from "@/components/dashboard/wound-assessor";

const firstAidTips = [
  {
    value: 'item-1',
    title: 'Minor Cuts and Scrapes',
    content: [
      'Wash your hands thoroughly with soap and water.',
      'Apply gentle pressure with a clean cloth to stop the bleeding.',
      'Clean the wound with cool water and gently pat dry.',
      'Apply an antibiotic ointment and cover with a sterile bandage.',
      'Change the bandage daily or if it becomes wet or dirty.'
    ]
  },
  {
    value: 'item-2',
    title: 'Minor Burns (First-Degree)',
    content: [
      'Immediately cool the burn under cool (not cold) running water for about 10 minutes.',
      'Remove jewelry or tight items from the burned area.',
      'Apply aloe vera gel or a moisturizer to soothe the skin.',
      'Cover the burn with a sterile gauze bandage (not fluffy cotton).',
      'Take an over-the-counter pain reliever if needed.'
    ]
  },
  {
    value: 'item-3',
    title: 'Insect Bites and Stings',
    content: [
      'If the stinger is present, remove it by scraping it away with a flat-edged object (like a credit card).',
      'Wash the area with soap and water.',
      'Apply a cold pack to reduce swelling and pain.',
      'Use an over-the-counter hydrocortisone cream or calamine lotion for itching.',
      'Watch for signs of an allergic reaction, such as difficulty breathing, and seek medical help if they occur.'
    ]
  },
  {
    value: 'item-4',
    title: 'Sprains',
    content: [
      'Follow the R.I.C.E. method: Rest, Ice, Compression, and Elevation.',
      'Rest the injured limb and avoid putting weight on it.',
      'Apply an ice pack for 15-20 minutes every 2-3 hours.',
      'Use an elastic compression bandage to reduce swelling.',
      'Elevate the injured limb above heart level whenever possible.'
    ]
  }
];

export default function FirstAidPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">First Aid Guidance</h1>
        <p className="text-muted-foreground">Quick tips for common issues and an AI tool for wound assessment.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
           <h2 className="font-headline text-2xl font-semibold">Common Issues</h2>
           <Accordion type="single" collapsible className="w-full">
            {firstAidTips.map(tip => (
              <AccordionItem key={tip.value} value={tip.value}>
                <AccordionTrigger>{tip.title}</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                    {tip.content.map((step, index) => <li key={index}>{step}</li>)}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="space-y-4">
          <h2 className="font-headline text-2xl font-semibold">AI Wound Assessment</h2>
          <WoundAssessor />
        </div>
      </div>
    </div>
  );
}
