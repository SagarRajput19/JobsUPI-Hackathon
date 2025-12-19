import React from 'react';
import { Job } from '@/data/jobs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Building2, Clock, IndianRupee } from 'lucide-react';

interface JobCardProps {
  job: Job;
  reason?: string;
  onClick?: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, reason, onClick }) => {
  const formatSalary = (min: number, max: number) => {
    return `₹${(min / 1000).toFixed(0)}K - ₹${(max / 1000).toFixed(0)}K/month`;
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-md transition-shadow border-border"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-foreground">{job.title}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <Building2 className="w-3 h-3" />
              <span>{job.company}</span>
            </div>
          </div>
          <Badge 
            variant={job.type === 'Full-time' ? 'default' : 'secondary'}
            className="text-xs"
          >
            {job.type}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {job.location}
          </span>
          <span className="flex items-center gap-1">
            <IndianRupee className="w-3 h-3" />
            {formatSalary(job.salary.min, job.salary.max)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {job.posted}
          </span>
        </div>

        {reason && (
          <div className="p-2 bg-success/5 rounded border border-success/20">
            <p className="text-xs text-success">{reason}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default JobCard;
