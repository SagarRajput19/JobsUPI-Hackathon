import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import ProfileAnalytics from '@/components/ProfileAnalytics';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { roles } from '@/data/roles';
import { getMatchingRoles, formatSalary } from '@/utils/matchingLogic';
import { 
  Lightbulb, 
  Briefcase, 
  GraduationCap, 
  Search, 
  ChevronRight,
  TrendingUp,
  Target
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { userProfile } = useAuth();
  const navigate = useNavigate();

  const userSkills = userProfile?.skills || [];
  const matchingRoles = getMatchingRoles(userSkills, 40);
  const topRoles = matchingRoles.slice(0, 3);
  const selectedRoleData = userProfile?.selectedRole 
    ? roles.find(r => r.id === userProfile.selectedRole)
    : null;

  const quickActions = [
    {
      title: 'Update Skills',
      description: 'Add or modify your skills',
      icon: Lightbulb,
      path: '/skills',
      color: 'text-primary'
    },
    {
      title: 'Explore Roles',
      description: 'Find matching job roles',
      icon: Briefcase,
      path: '/roles',
      color: 'text-success'
    },
    {
      title: 'Learning Path',
      description: 'Improve your skills',
      icon: GraduationCap,
      path: '/roadmap',
      color: 'text-warning'
    },
    {
      title: 'Find Jobs',
      description: 'Browse job listings',
      icon: Search,
      path: '/jobs',
      color: 'text-primary'
    }
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-1">
            Welcome back, {userProfile?.displayName}!
          </h1>
          <p className="text-muted-foreground">
            {userSkills.length === 0 
              ? 'Start by adding your skills to find matching jobs.' 
              : `You have ${userSkills.length} skills. Let's find the perfect job for you.`}
          </p>
        </div>

        {/* Analytics */}
        <ProfileAnalytics />

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map(action => (
            <Card 
              key={action.path}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate(action.path)}
            >
              <CardContent className="p-4">
                <action.icon className={`w-6 h-6 ${action.color} mb-2`} />
                <h3 className="font-medium text-sm">{action.title}</h3>
                <p className="text-xs text-muted-foreground">{action.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Selected Role */}
        {selectedRoleData && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-success" />
                Your Career Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{selectedRoleData.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {formatSalary(selectedRoleData.salaryRange.min, selectedRoleData.salaryRange.max)}
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate(`/roles/${selectedRoleData.id}`)}
                >
                  View Details
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Top Matching Roles */}
        {topRoles.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Top Matching Roles
                </CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigate('/roles')}
                >
                  See All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {topRoles.map(match => (
                <div 
                  key={match.role.id}
                  className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg cursor-pointer hover:bg-secondary transition-colors"
                  onClick={() => navigate(`/roles/${match.role.id}`)}
                >
                  <div>
                    <h4 className="font-medium">{match.role.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {formatSalary(match.role.salaryRange.min, match.role.salaryRange.max)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-semibold ${
                      match.matchPercentage >= 80 ? 'text-success' :
                      match.matchPercentage >= 60 ? 'text-primary' : 'text-warning'
                    }`}>
                      {match.matchPercentage}% match
                    </span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {userSkills.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="py-8 text-center">
              <Lightbulb className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Add Your Skills</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Tell us what skills you have and we'll find matching job opportunities.
              </p>
              <Button onClick={() => navigate('/skills')}>
                Add Skills
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;
