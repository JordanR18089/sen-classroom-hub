import { conditions, categoryLabels } from "@/lib/conditions";
import { ConditionDetail } from "@/components/condition-detail";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Print All — SEN Classroom Hub",
  description: "Printable view of all SEN conditions and medical protocols",
};

export default function PrintPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="text-center mb-8 print:mb-4">
        <h1 className="text-3xl font-bold">SEN Classroom Hub</h1>
        <p className="text-muted-foreground mt-2">
          Complete reference — {conditions.length} conditions across{" "}
          {Object.keys(categoryLabels).length} categories
        </p>
      </div>

      <div className="space-y-10">
        {conditions.map((condition) => (
          <article
            key={condition.id}
            className="border-b pb-8 last:border-b-0 print:break-inside-avoid"
          >
            <ConditionDetail condition={condition} />
          </article>
        ))}
      </div>
    </div>
  );
}
