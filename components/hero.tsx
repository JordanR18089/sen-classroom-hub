import { Badge } from "@/components/ui/badge";
import { conditions, getTotalStrategies, categoryLabels } from "@/lib/conditions";

export function Hero() {
  const totalStrategies = getTotalStrategies();
  const categoryCount = Object.keys(categoryLabels).length;

  return (
    <section className="py-10 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        SEN Classroom Hub
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
        A quick-reference guide for secondary school teachers covering special
        educational needs and medical conditions. Look up any condition to find
        signs, strategies, exam accommodations, and escalation guidance.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Badge variant="secondary" className="text-sm px-3 py-1">
          {conditions.length} Conditions
        </Badge>
        <Badge variant="secondary" className="text-sm px-3 py-1">
          {categoryCount} Categories
        </Badge>
        <Badge variant="secondary" className="text-sm px-3 py-1">
          {totalStrategies}+ Strategies
        </Badge>
      </div>
    </section>
  );
}
