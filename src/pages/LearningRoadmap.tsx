import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import { roles } from '@/data/roles';
import { skills } from '@/data/skills';
import { roadmapSteps, getStepsForSkills } from '@/data/roadmap';
import { calculateRoleMatch } from '@/utils/matchingLogic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { 
  GraduationCap, 
  CheckCircle2, 
  Circle, 
  Clock, 
  BookOpen,
  AlertCircle,
  ChevronRight
} from 'lucide-react';

const LearningRoadmap: React.FC = () => {
  const { userProfile, updateUserProfile } = useAuth();
  const { toast } = useToast();
  const [completedSteps, setCompletedSteps] = useState<string[]>(
    userProfile?.completedRoadmapSteps || []
  );

  const userSkills = userProfile?.skills || [];
  const selectedRoleId = userProfile?.selectedRole;
  const selectedRole = selectedRoleId ? roles.find(r => r.id === selectedRoleId) : null;

  // Get missing skills for the selected role
  const missingSkillIds = selectedRole 
    ? calculateRoleMatch(userSkills, selectedRole).missingSkills
    : [];

  // Get roadmap steps for missing skills
  const roadmapData = getStepsForSkills(missingSkillIds);

  const getSkillName = (skillId: string) => {
    return skills.find(s => s.id === skillId)?.name || skillId;
  };

  const toggleStepCompletion = async (stepId: string) => {
    const newCompleted = completedSteps.includes(stepId)
      ? completedSteps.filter(id => id !== stepId)
      : [...completedSteps, stepId];
    
    setCompletedSteps(newCompleted);

    // Calculate new readiness score
    let readinessScore = userProfile?.readinessScore || 0;
    if (selectedRole) {
      const matchResult = calculateRoleMatch(userSkills, selectedRole);
      const baseScore = matchResult.matchPercentage;
      const totalSteps = roadmapData.length;
      const completionBonus = totalSteps > 0 
        ? Math.min(20, (newCompleted.length / totalSteps) * 20)
        : 0;
      readinessScore = Math.min(100, Math.round(baseScore + completionBonus));
    }

    try {
      await updateUserProfile({ 
        completedRoadmapSteps: newCompleted,
        readinessScore
      });
      
      if (!completedSteps.includes(stepId)) {
        toast({ 
          title: 'Step Completed!', 
          description: 'Your readiness score has been updated.' 
        });
      }
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: 'Failed to update progress.',
        variant: 'destructive'
      });
    }
  };

  // Group steps by skill
  const groupedSteps = missingSkillIds.reduce((acc, skillId) => {
    const steps = roadmapSteps[skillId] || [];
    if (steps.length > 0) {
      acc.push({
        skillId,
        skillName: getSkillName(skillId),
        steps
      });
    }
    return acc;
  }, [] as { skillId: string; skillName: string; steps: typeof roadmapData }[]);

  if (!selectedRole) {
    return (
      <Layout>
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Role Selected</h2>
          <p className="text-muted-foreground mb-4">
            Please select a career goal to see your learning roadmap.
          </p>
          <Button onClick={() => window.location.href = '/roles'}>
            Explore Roles
          </Button>
        </div>
      </Layout>
    );
  }

  if (missingSkillIds.length === 0) {
    return (
      <Layout>
        <div className="text-center py-12">
          <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">You're Ready!</h2>
          <p className="text-muted-foreground mb-4">
            You have all the skills needed for {selectedRole.title}.
          </p>
          <Button onClick={() => window.location.href = `/jobs?role=${selectedRole.id}`}>
            Find Jobs
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </Layout>
    );
  }

  const totalSteps = roadmapData.length;
  const completedCount = completedSteps.length;
  const progressPercentage = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Learning Roadmap</h1>
          <p className="text-muted-foreground">
            Build skills for: <span className="font-medium text-foreground">{selectedRole.title}</span>
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="py-4">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">
                  {completedCount} of {totalSteps} steps completed
                </p>
                <p className="text-sm text-muted-foreground">
                  {missingSkillIds.length} skills to learn
                </p>
              </div>
              <div className="text-2xl font-bold text-primary">
                {progressPercentage}%
              </div>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Roadmap by Skill */}
        {groupedSteps.map(group => (
          <Card key={group.skillId}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" />
                {group.skillName}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {group.steps.map((step, index) => {
                const isCompleted = completedSteps.includes(step.id);
                return (
                  <div 
                    key={step.id}
                    className={`p-4 rounded-lg border transition-colors ${
                      isCompleted 
                        ? 'bg-success/5 border-success/30' 
                        : 'bg-secondary/50 border-border hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleStepCompletion(step.id)}
                        className="mt-0.5 flex-shrink-0"
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-success" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground hover:text-primary" />
                        )}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`font-medium ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>
                            Step {index + 1}: {step.title}
                          </h4>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {step.duration}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {step.resources.map((resource, i) => (
                            <span 
                              key={i}
                              className="text-xs px-2 py-0.5 bg-secondary rounded"
                            >
                              {resource}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ))}

        {groupedSteps.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="py-8 text-center">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">No Learning Content Available</h3>
              <p className="text-sm text-muted-foreground">
                Learning materials for the required skills are coming soon.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default LearningRoadmap;
