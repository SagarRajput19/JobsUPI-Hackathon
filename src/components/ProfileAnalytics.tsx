import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { skills, skillCategories } from '@/data/skills';
import { CheckCircle2 } from 'lucide-react';

interface ProfileAnalyticsProps {
  compact?: boolean;
}

const ProfileAnalytics: React.FC<ProfileAnalyticsProps> = ({ compact = false }) => {
  const { userProfile } = useAuth();
  
  const totalSkills = userProfile?.skills.length || 0;
  const readinessScore = userProfile?.readinessScore || 0;
  const selectedRole = userProfile?.selectedRole;
  const completedSteps = userProfile?.completedRoadmapSteps.length || 0;

  // Calculate skill gap (simplified)
  const skillGap = selectedRole ? Math.max(0, 5 - totalSkills) : 0;

  if (compact) {
    return (
      <div className="grid grid-cols-2 gap-3">
        <div className="stat-card">
          <p className="text-xs text-muted-foreground mb-1">Skills</p>
          <p className="text-xl font-semibold">{totalSkills}</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-muted-foreground mb-1">Readiness</p>
          <p className="text-xl font-semibold">{readinessScore}%</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card-elevated p-5">
      <h3 className="text-lg font-semibold mb-4">Your Profile Analytics</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="stat-card">
          <p className="text-xs text-muted-foreground mb-1">Total Skills</p>
          <p className="text-2xl font-bold text-primary">{totalSkills}</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-muted-foreground mb-1">Job Readiness</p>
          <p className="text-2xl font-bold text-success">{readinessScore}%</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-muted-foreground mb-1">Skill Gap</p>
          <p className="text-2xl font-bold text-warning">{skillGap}</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-muted-foreground mb-1">Steps Done</p>
          <p className="text-2xl font-bold">{completedSteps}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Job Readiness Progress</span>
          <span className="font-medium">{readinessScore}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${readinessScore}%` }}
          />
        </div>
      </div>

      {selectedRole && (
        <div className="mt-4 p-3 bg-secondary/50 rounded-lg flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-success" />
          <span className="text-sm">
            Selected Role: <span className="font-medium">{selectedRole}</span>
          </span>
        </div>
      )}
    </div>
  );
};

export default ProfileAnalytics;
