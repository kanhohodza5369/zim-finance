import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Icon } from "@iconify/react";

interface EducationArticleProps {
  title: string;
  content: string;
  onBack: () => void;
  readingProgress?: number;
}

const EducationArticle = ({ title, content, onBack, readingProgress = 0 }: EducationArticleProps) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="flex items-center gap-2 hover:bg-primary/10"
        >
          <Icon icon="solar:arrow-left-bold" className="w-4 h-4" />
          Back to Articles
        </Button>
        <Badge variant="secondary" className="px-3 py-1">
          <Icon icon="solar:time-bold-duotone" className="w-4 h-4 mr-1" />
          5 min read
        </Badge>
      </div>

      {/* Reading Progress */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary">Reading Progress</span>
            <span className="text-sm text-muted-foreground">{readingProgress}%</span>
          </div>
          <Progress value={readingProgress} className="h-2" />
        </CardContent>
      </Card>

      {/* Article Content */}
      <Card className="border-2 border-primary/10">
        <CardHeader className="pb-6">
          <CardTitle className="text-2xl text-primary">{title}</CardTitle>
        </CardHeader>
        <CardContent className="prose max-w-none">
          <div 
            className="text-foreground leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button className="flex-1 bg-gradient-to-r from-primary via-primary-light to-accent">
          <Icon icon="solar:check-circle-bold-duotone" className="w-4 h-4 mr-2" />
          Mark as Complete
        </Button>
        <Button variant="outline" className="flex-1">
          <Icon icon="solar:bookmark-bold-duotone" className="w-4 h-4 mr-2" />
          Bookmark
        </Button>
      </div>
    </div>
  );
};

export default EducationArticle;