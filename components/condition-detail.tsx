import { type Condition, categoryColors, categoryLabels } from "@/lib/conditions";
import { Badge } from "@/components/ui/badge";
import { EmergencyBox } from "@/components/emergency-box";
import { EscalationBox } from "@/components/escalation-box";

interface ConditionDetailProps {
  condition: Condition;
}

function Section({
  title,
  icon,
  items,
}: {
  title: string;
  icon: string;
  items: string[];
}) {
  return (
    <div>
      <h3 className="font-semibold text-base mb-2 flex items-center gap-2">
        <span>{icon}</span> {title}
      </h3>
      <ul className="space-y-1.5 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1 text-xs">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ConditionDetail({ condition }: ConditionDetailProps) {
  const colors = categoryColors[condition.category];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold">{condition.name}</h2>
        <Badge className={colors.badge}>{categoryLabels[condition.category]}</Badge>
      </div>
      <p className="text-muted-foreground">{condition.fullName}</p>

      {condition.emergency && <EmergencyBox protocol={condition.emergency} />}

      <Section title="Signs to Spot" icon="👁️" items={condition.signs} />
      <Section
        title="Classroom Strategies"
        icon="💡"
        items={condition.strategies}
      />
      <Section
        title="Exam Accommodations"
        icon="📝"
        items={condition.accommodations}
      />

      <EscalationBox text={condition.escalate} />

      {condition.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-2">
          {condition.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
