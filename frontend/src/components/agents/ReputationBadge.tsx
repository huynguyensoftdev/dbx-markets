interface ReputationBadgeProps {
  score: number;
}

export function ReputationBadge({ score }: ReputationBadgeProps) {
  const color = score >= 70 ? 'text-green-600' : score >= 40 ? 'text-yellow-600' : 'text-red-600';
  return <span className={`font-bold text-lg ${color}`}>{score}/100</span>;
}
