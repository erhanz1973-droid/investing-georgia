import { DeveloperCard } from "@/components/developers/DeveloperCard";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/Section";
import { developers } from "@/data/developers";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gurcistan Gayrimenkul Geliştiricileri",
  description:
    "Batum ve Tiflis'te proje gelistiren oncu gayrimenkul sirketleri ve guncel projeleri.",
};

export default function DevelopersPage() {
  return (
    <div className="pt-24 pb-16">
      <Container>
        <SectionHeader
          label="Geliştiriciler"
          title="Gurcistan'in Oncu Proje Geliştiricileri"
          subtitle="Alliance Group ve diger lider firmalar tarafindan gelistirilen premium projeler"
        />
        <div className="space-y-10">
          {developers.map((dev) => (
            <DeveloperCard key={dev.slug} developer={dev} />
          ))}
        </div>
      </Container>
    </div>
  );
}
