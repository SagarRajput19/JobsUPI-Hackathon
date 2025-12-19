import React from 'react';
import { MatchResult, formatSalary } from '@/utils/matchingLogic';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Briefcase, ChevronRight } from 'lucide-react';

interface RoleCardProps {
  matchResult: MatchResult;
  onClick: () => void;
}

const RoleCard: React.FC<RoleCardProps> = ({ matchResult, onClick }) => {
  const { role, matchPercentage, justification } = matchResult;

  const getMatchColor = () => {
    if (matchPercentage >= 80) return 'bg-success/10 text-success';
    if (matchPercentage >= 60) return 'bg-primary/10 text-primary';
    return 'bg-warning/10 text-warning';
  };

  const getDemandBadge = () => {
    switch (role.demand) {
      case 'High':
        return <Badge variant="outline" className="text-success border-success/30 bg-success/5">High Demand</Badge>;
      case 'Medium':
        return <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5">Medium Demand</Badge>;
      default:
        return <Badge variant="outline" className="text-muted-foreground">Low Demand</Badge>;
    }
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-md transition-shadow border-border"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-1">{role.title}</h3>
            <div className="flex items-center gap-2 flex-wrap">
              {getDemandBadge()}
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {formatSalary(role.salaryRange.min, role.salaryRange.max)}
              </span>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getMatchColor()}`}>
            {matchPercentage}% match
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {justification}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Briefcase className="w-3 h-3" />
            <span>{role.requiredSkills.length} skills needed</span>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </div>
      </CardContent>
    </Card>
  );
};

export default RoleCard;
