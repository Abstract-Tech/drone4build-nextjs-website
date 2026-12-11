import { HeroSection } from "@/components/layout/section";

type NewsHeroSectionProps = {
  description: string;
  eyebrow: string;
  title: string;
};

export default function NewsHeroSection({
  description,
  eyebrow,
  title,
}: NewsHeroSectionProps) {
  return (
    <HeroSection
      eyebrow={eyebrow}
      title={title}
      description={description}
      titleClassName="max-w-4xl"
    />
  );
}
