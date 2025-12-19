import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import { roles } from '@/data/roles';
import { skills } from '@/data/skills';
import { calculateRoleMatch, formatSalary } from '@/utils/matchingLogic';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  Target,
  Briefcase,
  GraduationCap
} from 'lucide-react';

const RoleDetail: React.FC = () => {
  const { roleId } = useParams<{ roleId: string }>();
  const navigate = useNavigate();
  const { userProfile, updateUserProfile } = useAuth();
  const { toast } = useToast();

  const role = roles.find(r => r.id === roleId);
  const userSkills = userProfile?.skills || [];

  if (!role) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold">Role not found</h2>
          <Button variant="outline" onClick={() => navigate('/roles')} className="mt-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Roles
          </Button>
        </div>
      </Layout>
    );
  }

  const matchResult = calculateRoleMatch(userSkills, role);
  const isSelected = userProfile?.selectedRole === role.id;

  const getSkillName = (skillId: string) => {
    return skills.find(s => s.id === skillId)?.name || skillId;
  };

  const handleSelectRole = async () => {
    try {
      await updateUserProfile({ 
        selectedRole: role.id,
        readinessScore: matchResult.matchPercentage
      });
      toast({ 
        title: 'Career Goal Set!', 
        description: `${role.title} is now your target role.` 
      });
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: 'Failed to set career goal.',
        variant: 'destructive'
      });
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate('/roles')}
          className="gap-2 -ml-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Roles
        </Button>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{role.title}</h1>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <Badge variant={role.demand === 'High' ? 'default' : 'secondary'}>
                {role.demand} Demand
              </Badge>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {formatSalary(role.salaryRange.min, role.salaryRange.max)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`px-4 py-2 rounded-lg text-lg font-bold ${
              matchResult.matchPercentage >= 80 ? 'bg-success/10 text-success' :
              matchResult.matchPercentage >= 60 ? 'bg-primary/10 text-primary' :
              'bg-warning/10 text-warning'
            }`}>
              {matchResult.matchPercentage}% Match
            </div>
            {!isSelected ? (
              <Button onClick={handleSelectRole} className="gap-2">
                <Target className="w-4 h-4" />
                Set as Goal
              </Button>
            ) : (
              <Button variant="secondary" disabled className="gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Current Goal
              </Button>
            )}
          </div>
        </div>

        {/* Description */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              About This Role
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{role.description}</p>
          </CardContent>
        </Card>

        {/* Responsibilities */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Key Responsibilities</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {role.responsibilities.map((resp, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-muted-foreground">{resp}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Skills Analysis */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Skills You Have */}
          <Card className="border-success/30 bg-success/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2 text-success">
                <CheckCircle2 className="w-4 h-4" />
                Skills You Have ({matchResult.matchedSkills.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {matchResult.matchedSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {matchResult.matchedSkills.map(skillId => (
                    <span key={skillId} className="chip chip-success">
                      {getSkillName(skillId)}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  You don't have any required skills yet.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Skills to Learn */}
          <Card className="border-warning/30 bg-warning/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2 text-warning">
                <XCircle className="w-4 h-4" />
                Skills to Learn ({matchResult.missingSkills.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {matchResult.missingSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {matchResult.missingSkills.map(skillId => (
                    <span key={skillId} className="chip chip-warning">
                      {getSkillName(skillId)}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  You have all required skills!
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        {matchResult.missingSkills.length > 0 && (
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-8 h-8 text-primary" />
                  <div>
                    <p className="font-semibold">Ready to bridge the skill gap?</p>
                    <p className="text-sm text-muted-foreground">
                      View the learning roadmap to acquire missing skills.
                    </p>
                  </div>
                </div>
                <Button onClick={() => navigate('/roadmap')}>
                  View Roadmap
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* View Jobs CTA */}
        <div className="flex justify-center">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => navigate(`/jobs?role=${role.id}`)}
            className="gap-2"
          >
            <Briefcase className="w-4 h-4" />
            View {role.title} Jobs
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default RoleDetail;
