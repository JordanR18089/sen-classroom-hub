import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConditionDetail } from "@/components/condition-detail";
import { PrintButton } from "@/components/print-button";
import { conditions, getConditionById } from "@/lib/conditions";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return conditions.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const condition = getConditionById(id);
  if (!condition) return { title: "Not Found" };
  return {
    title: `${condition.name} — SEN Classroom Hub`,
    description: `Signs, strategies, and accommodations for ${condition.fullName}`,
  };
}

export default async function ConditionPage({ params }: PageProps) {
  const { id } = await params;
  const condition = getConditionById(id);

  if (!condition) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-1.5">
            <ArrowLeft className="h-4 w-4" />
            Back to all conditions
          </Button>
        </Link>
        <PrintButton />
      </div>
      <ConditionDetail condition={condition} />
    </div>
  );
}
