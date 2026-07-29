import { Badge } from '@/components/ui/badge';

interface ReputationBadgeProps {
  score: number;
}

export function ReputationBadge({ score }: ReputationBadgeProps) {
  const variant = score >= 70 ? 'default' : score >= 40 ? 'secondary' : 'destructive';
  const label = score >= 70 ? 'High' : score >= 40 ? 'Moderate' : 'Low';
  return (
    <Badge variant={variant}>
      {label} ({score}/100)
    </Badge>
  );
}
