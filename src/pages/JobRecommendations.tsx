import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import JobCard from '@/components/JobCard';
import { jobs } from '@/data/jobs';
import { roles } from '@/data/roles';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import { Search, Briefcase, AlertCircle } from 'lucide-react';

const JobRecommendations: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { userProfile } = useAuth();

  const roleFilter = searchParams.get('role') || (userProfile?.selectedRole || 'all');
  
  const userSkills = userProfile?.skills || [];
  const selectedRole = userProfile?.selectedRole;

  // Filter jobs based on role
  const filteredJobs = roleFilter === 'all' 
    ? jobs 
    : jobs.filter(job => job.roleId === roleFilter);

  // Generate recommendation reasons
  const getRecommendationReason = (job: typeof jobs[0]) => {
    const role = roles.find(r => r.id === job.roleId);
    if (!role) return undefined;

    const matchedSkills = role.requiredSkills.filter(s => userSkills.includes(s));
    const matchPercentage = Math.round((matchedSkills.length / role.requiredSkills.length) * 100);

    if (job.roleId === selectedRole) {
      return `Matches your career goal • ${matchPercentage}% skill match`;
    }
    if (matchPercentage >= 60) {
      return `Good skill match (${matchPercentage}%) for ${role.title}`;
    }
    if (matchPercentage >= 40) {
      return `Potential match (${matchPercentage}%) • Some skills needed`;
    }
    return undefined;
  };

  const handleRoleChange = (value: string) => {
    if (value === 'all') {
      searchParams.delete('role');
    } else {
      searchParams.set('role', value);
    }
    setSearchParams(searchParams);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Find Jobs</h1>
            <p className="text-muted-foreground">
              {filteredJobs.length} jobs available
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Filter by role:</span>
            <Select value={roleFilter} onValueChange={handleRoleChange}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                {roles.map(role => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* No Skills Warning */}
        {userSkills.length === 0 && (
          <Card className="bg-warning/5 border-warning/30">
            <CardContent className="py-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-warning" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Add your skills for better recommendations</p>
                  <p className="text-xs text-muted-foreground">
                    We'll show you jobs that match your skill set.
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate('/skills')}>
                  Add Skills
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recommended Jobs (matching selected role) */}
        {selectedRole && roleFilter === 'all' && (
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-success rounded-full"></span>
              Recommended for You
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {jobs
                .filter(job => job.roleId === selectedRole)
                .slice(0, 4)
                .map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    reason={getRecommendationReason(job)}
                  />
                ))}
            </div>
          </div>
        )}

        {/* All/Filtered Jobs */}
        <div>
          {selectedRole && roleFilter === 'all' && (
            <h2 className="text-lg font-semibold mb-3">All Jobs</h2>
          )}
          <div className="grid gap-3 md:grid-cols-2">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                reason={getRecommendationReason(job)}
              />
            ))}
          </div>
        </div>

        {filteredJobs.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="py-8 text-center">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">No Jobs Found</h3>
              <p className="text-sm text-muted-foreground">
                Try changing the role filter to see more jobs.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default JobRecommendations;
