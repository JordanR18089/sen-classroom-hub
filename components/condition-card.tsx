"use client";

import { useState } from "react";
import Link from "next/link";
import { type Condition, categoryColors, categoryLabels } from "@/lib/conditions";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { ConditionDetail } from "@/components/condition-detail";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConditionCardProps {
  condition: Condition;
}

export function ConditionCard({ condition }: ConditionCardProps) {
  const [expanded, setExpanded] = useState(false);
  const colors = categoryColors[condition.category];

  return (
    <Card
      className={cn(
        "transition-all duration-200 cursor-pointer hover:shadow-md",
        colors.border,
        expanded && "col-span-full"
      )}
    >
      <CardHeader
        className="pb-3"
        onClick={() => setExpanded(!expanded)}
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setExpanded(!expanded);
          }
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-lg leading-tight">
                {condition.name}
              </h3>
              <Badge className={cn("text-xs", colors.badge)}>
                {categoryLabels[condition.category]}
              </Badge>
              {condition.emergency && (
                <Badge variant="destructive" className="text-xs">
                  Emergency Protocol
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {condition.fullName}
            </p>
          </div>
          <div className="shrink-0 text-muted-foreground">
            {expanded ? (
              <ChevronUp className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </div>
        </div>
        {!expanded && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            <span className="text-xs text-muted-foreground">
              {condition.signs.length} signs
            </span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">
              {condition.strategies.length} strategies
            </span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">
              {condition.accommodations.length} accommodations
            </span>
          </div>
        )}
      </CardHeader>
      {expanded && (
        <CardContent className="pt-0">
          <ConditionDetail condition={condition} />
          <div className="mt-4 pt-4 border-t">
            <Link
              href={`/condition/${condition.id}`}
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              Open full page <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
