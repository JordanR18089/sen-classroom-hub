interface EscalationBoxProps {
  text: string;
}

export function EscalationBox({ text }: EscalationBoxProps) {
  return (
    <div className="rounded-lg border-2 border-amber-500 bg-amber-50 dark:bg-amber-950/30 p-4">
      <h4 className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-2 mb-2">
        <span className="text-lg">⚠️</span> When to Escalate
      </h4>
      <p className="text-sm text-amber-900 dark:text-amber-200">{text}</p>
    </div>
  );
}
