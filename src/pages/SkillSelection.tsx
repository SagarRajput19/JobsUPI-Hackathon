import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
import SkillChip from '@/components/SkillChip';
import { skills, skillCategories } from '@/data/skills';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Check, Lightbulb } from 'lucide-react';

const SkillSelection: React.FC = () => {
  const { userProfile, updateUserProfile } = useAuth();
  const { toast } = useToast();
  const [selectedSkills, setSelectedSkills] = useState<string[]>(userProfile?.skills || []);
  const [isSaving, setIsSaving] = useState(false);

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(s => s !== skillId)
        : [...prev, skillId]
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Calculate readiness score based on skills
      const readinessScore = Math.min(100, selectedSkills.length * 10);
      await updateUserProfile({ 
        skills: selectedSkills,
        readinessScore
      });
      toast({ 
        title: 'Skills Updated', 
        description: `You now have ${selectedSkills.length} skills in your profile.` 
      });
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: 'Failed to save skills. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const groupedSkills = skillCategories.map(category => ({
    category,
    skills: skills.filter(s => s.category === category)
  }));

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Skills</h1>
            <p className="text-muted-foreground">Select the skills you already have</p>
          </div>
          <Button 
            onClick={handleSave} 
            disabled={isSaving}
            className="gap-2"
          >
            <Check className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save Skills'}
          </Button>
        </div>

        {/* Selected Count */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-primary">{selectedSkills.length} skills selected</p>
                <p className="text-sm text-muted-foreground">
                  More skills = better job matches
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills by Category */}
        {groupedSkills.map(group => (
          <Card key={group.category}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">{group.category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {group.skills.map(skill => (
                  <SkillChip
                    key={skill.id}
                    name={skill.name}
                    selected={selectedSkills.includes(skill.id)}
                    onClick={() => toggleSkill(skill.id)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Layout>
  );
};

export default SkillSelection;
