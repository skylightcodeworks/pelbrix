import { HopsigBelowFoldSections } from "@/components/sections/HopsigBelowFoldSections";

export default function WorksPage() {
  return (
    <main className="min-h-screen bg-[#080B12]">
      <HopsigBelowFoldSections
        showServices={false}
        showAgentic={false}
        showCompany={false}
      />
    </main>
  );
}