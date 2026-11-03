import { Hero } from '@/components/home/Hero';
import { WorkflowSection } from '@/components/home/WorkflowSection';
import { CtaBanner } from '@/components/home/CtaBanner';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section with Heading & CTAs */}
      <Hero />

      {/* 2. Four-step workflow section */}
      <WorkflowSection />

      {/* 3. Final CTA Banner */}
      <CtaBanner />
    </div>
  );
}
