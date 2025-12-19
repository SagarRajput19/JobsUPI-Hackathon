import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import RoleCard from '@/components/RoleCard';
import { getMatchingRoles } from '@/utils/matchingLogic';
import { Card, CardContent } from '@/components/ui/card';
import { Briefcase, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RoleExplorer: React.FC = () => {
  const { userProfile } = useAuth();
  const navigate = useNavigate();

  const userSkills = userProfile?.skills || [];
  const matchingRoles = getMatchingRoles(userSkills, 0); // Get all roles

  const highMatches = matchingRoles.filter(r => r.matchPercentage >= 60);
  const potentialMatches = matchingRoles.filter(r => r.matchPercentage >= 40 && r.matchPercentage < 60);
  const lowMatches = matchingRoles.filter(r => r.matchPercentage < 40);

  if (userSkills.length === 0) {
    return (
      <Layout>
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Skills Added Yet</h2>
          <p className="text-muted-foreground mb-4">
            Please add your skills first to see matching job roles.
          </p>
          <Button onClick={() => navigate('/skills')}>
            Add Skills
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Job Roles</h1>
          <p className="text-muted-foreground">
            Based on your {userSkills.length} skills, here are matching roles
          </p>
        </div>

        {/* High Matches */}
        {highMatches.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-success rounded-full"></span>
              Great Matches (60%+)
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {highMatches.map(match => (
                <RoleCard
                  key={match.role.id}
                  matchResult={match}
                  onClick={() => navigate(`/roles/${match.role.id}`)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Potential Matches */}
        {potentialMatches.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-warning rounded-full"></span>
              Potential Matches (40-59%)
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {potentialMatches.map(match => (
                <RoleCard
                  key={match.role.id}
                  matchResult={match}
                  onClick={() => navigate(`/roles/${match.role.id}`)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Low Matches */}
        {lowMatches.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 text-muted-foreground">
              <span className="w-2 h-2 bg-border rounded-full"></span>
              Explore More Roles
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {lowMatches.map(match => (
                <RoleCard
                  key={match.role.id}
                  matchResult={match}
                  onClick={() => navigate(`/roles/${match.role.id}`)}
                />
              ))}
            </div>
          </div>
        )}

        {matchingRoles.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="py-8 text-center">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">No Roles Found</h3>
              <p className="text-sm text-muted-foreground">
                Try adding more skills to find matching roles.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default RoleExplorer;
