interface EmergencyBoxProps {
  protocol: string;
}

export function EmergencyBox({ protocol }: EmergencyBoxProps) {
  const lines = protocol.split("\n");
  const title = lines[0];
  const steps = lines.slice(1);

  return (
    <div className="rounded-lg border-2 border-red-500 bg-red-50 dark:bg-red-950/30 p-4">
      <h4 className="font-bold text-red-700 dark:text-red-400 flex items-center gap-2 mb-2">
        <span className="text-lg">🚨</span> {title}
      </h4>
      <ol className="space-y-1 text-sm text-red-900 dark:text-red-200">
        {steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
