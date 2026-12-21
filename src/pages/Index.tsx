import { Hero } from "@/components/Hero";
import { SectionLayout } from "@/components/SectionLayout";

const Index = () => {
  return (
    <SectionLayout fitViewport>
      <div className="flex min-h-0 flex-1 flex-col">
        <Hero />
      </div>
    </SectionLayout>
  );
};

export default Index;
