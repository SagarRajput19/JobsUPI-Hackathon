import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import ProfileAnalytics from '@/components/ProfileAnalytics';
import { roles } from '@/data/roles';
import { skills } from '@/data/skills';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, Target, Lightbulb, Save } from 'lucide-react';

const Profile: React.FC = () => {
  const { userProfile, updateUserProfile } = useAuth();
  const { toast } = useToast();
  const [displayName, setDisplayName] = useState(userProfile?.displayName || '');
  const [isSaving, setIsSaving] = useState(false);

  const selectedRole = userProfile?.selectedRole 
    ? roles.find(r => r.id === userProfile.selectedRole)
    : null;

  const userSkillNames = (userProfile?.skills || [])
    .map(skillId => skills.find(s => s.id === skillId)?.name)
    .filter(Boolean);

  const handleSave = async () => {
    if (!displayName.trim()) {
      toast({ title: 'Error', description: 'Name cannot be empty.', variant: 'destructive' });
      return;
    }

    setIsSaving(true);
    try {
      await updateUserProfile({ displayName: displayName.trim() });
      toast({ title: 'Profile Updated', description: 'Your profile has been saved.' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to update profile.', variant: 'destructive' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearRole = async () => {
    try {
      await updateUserProfile({ selectedRole: null });
      toast({ title: 'Career Goal Cleared', description: 'You can select a new role anytime.' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to clear role.', variant: 'destructive' });
    }
  };

  return (
    <Layout>
      <div className="space-y-6 max-w-2xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        {/* Analytics Summary */}
        <ProfileAnalytics />

        {/* Basic Info */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <User className="w-4 h-4" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{userProfile?.email}</span>
              </div>
            </div>
            <Button onClick={handleSave} disabled={isSaving} className="gap-2">
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </CardContent>
        </Card>

        {/* Career Goal */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="w-4 h-4" />
              Career Goal
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedRole ? (
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{selectedRole.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedRole.demand} demand role
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={handleClearRole}>
                  Change Role
                </Button>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-muted-foreground mb-3">No career goal selected</p>
                <Button 
                  variant="outline" 
                  onClick={() => window.location.href = '/roles'}
                >
                  Explore Roles
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Skills Summary */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              My Skills ({userSkillNames.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {userSkillNames.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {userSkillNames.map((name, index) => (
                  <span key={index} className="chip chip-default">
                    {name}
                  </span>
                ))}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-muted-foreground mb-3">No skills added yet</p>
                <Button 
                  variant="outline" 
                  onClick={() => window.location.href = '/skills'}
                >
                  Add Skills
                </Button>
              </div>
            )}
            {userSkillNames.length > 0 && (
              <Button 
                variant="link" 
                className="px-0 mt-3"
                onClick={() => window.location.href = '/skills'}
              >
                Edit Skills
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Profile;
