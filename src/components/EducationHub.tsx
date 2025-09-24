import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Icon } from "@iconify/react";

interface Article {
  id: string;
  title: string;
  category: string;
  readTime: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  completed: boolean;
  description: string;
  icon: string;
}

interface Quiz {
  id: string;
  title: string;
  questions: number;
  score?: number;
  completed: boolean;
}

const EducationHub = () => {
  const [articles] = useState<Article[]>([
    {
      id: '1',
      title: 'Building Your Emergency Fund',
      category: 'Savings',
      readTime: 5,
      difficulty: 'Beginner',
      completed: true,
      description: 'Learn why emergency funds are crucial and how to build one step by step.',
      icon: 'solar:shield-cross-bold-duotone'
    },
    {
      id: '2',
      title: 'Understanding Inflation in Zimbabwe',
      category: 'Economics',
      readTime: 8,
      difficulty: 'Intermediate',
      completed: false,
      description: 'Navigate the economic landscape and protect your savings from inflation.',
      icon: 'solar:graph-up-bold-duotone'
    },
    {
      id: '3',
      title: 'Mobile Money Management',
      category: 'Digital Finance',
      readTime: 6,
      difficulty: 'Beginner',
      completed: false,
      description: 'Master EcoCash, OneMoney, and other mobile money platforms safely.',
      icon: 'solar:smartphone-2-bold-duotone'
    },
    {
      id: '4',
      title: 'Starting a Small Business',
      category: 'Entrepreneurship',
      readTime: 12,
      difficulty: 'Advanced',
      completed: false,
      description: 'From idea to launch: a comprehensive guide for Zimbabwean entrepreneurs.',
      icon: 'solar:users-group-two-rounded-bold-duotone'
    },
    {
      id: '5',
      title: 'Budgeting for Students',
      category: 'Budgeting',
      readTime: 7,
      difficulty: 'Beginner',
      completed: true,
      description: 'Manage your student budget effectively while building good money habits.',
      icon: 'solar:book-bookmark-bold-duotone'
    },
    {
      id: '6',
      title: 'Investment Basics: Treasury Bills',
      category: 'Investing',
      readTime: 10,
      difficulty: 'Intermediate',
      completed: false,
      description: 'Safe investment options for beginners in the Zimbabwean market.',
      icon: 'solar:star-bold-duotone'
    }
  ]);

  const [quizzes] = useState<Quiz[]>([
    {
      id: '1',
      title: 'Emergency Fund Basics',
      questions: 5,
      score: 80,
      completed: true
    },
    {
      id: '2',
      title: 'Budgeting Fundamentals',
      questions: 8,
      completed: false
    },
    {
      id: '3',
      title: 'Mobile Money Safety',
      questions: 6,
      score: 90,
      completed: true
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Savings', 'Budgeting', 'Economics', 'Digital Finance', 'Entrepreneurship', 'Investing'];
  
  const completedArticles = articles.filter(a => a.completed).length;
  const totalReadTime = articles.filter(a => a.completed).reduce((sum, a) => sum + a.readTime, 0);
  const averageQuizScore = quizzes.filter(q => q.completed && q.score).reduce((sum, q) => sum + (q.score || 0), 0) / quizzes.filter(q => q.completed && q.score).length || 0;

  const filteredArticles = selectedCategory === 'All' 
    ? articles 
    : articles.filter(a => a.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-success/10 text-success';
      case 'Intermediate': return 'bg-warning/10 text-warning';
      case 'Advanced': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted/10 text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <Icon icon="solar:book-bookmark-bold-duotone" className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-primary">Education Hub</h2>
        </div>
        <p className="text-muted-foreground text-lg">Learn financial skills tailored for Zimbabwe</p>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-primary/20 hover:shadow-xl hover:scale-105 transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-base text-primary">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Icon icon="solar:book-bookmark-bold-duotone" className="w-5 h-5" />
              </div>
              Articles Read
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{completedArticles}</div>
            <p className="text-sm text-muted-foreground">out of {articles.length} articles</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-2 border-accent/20 hover:shadow-xl hover:scale-105 transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-base text-accent">
              <div className="p-2 bg-accent/10 rounded-xl">
                <Icon icon="solar:play-circle-bold-duotone" className="w-5 h-5" />
              </div>
              Learning Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{totalReadTime} min</div>
            <p className="text-sm text-muted-foreground">total reading time</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-success/5 to-success/10 border-2 border-success/20 hover:shadow-xl hover:scale-105 transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-base text-success">
              <div className="p-2 bg-success/10 rounded-xl">
                <Icon icon="solar:star-bold-duotone" className="w-5 h-5" />
              </div>
              Quiz Average
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">{averageQuizScore.toFixed(0)}%</div>
            <p className="text-sm text-muted-foreground">quiz performance</p>
          </CardContent>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? "bg-primary hover:bg-primary/90" : ""}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Financial Articles</h3>
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredArticles.map((article) => {
            return (
              <Card key={article.id} className="hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-card to-card/80 border-2 border-primary/10">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-2xl">
                        <Icon icon={article.icon} className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{article.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">{article.category}</p>
                      </div>
                    </div>
                    {article.completed && (
                      <div className="p-2 bg-success/10 rounded-xl">
                        <Icon icon="solar:check-circle-bold-duotone" className="w-5 h-5 text-success" />
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{article.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="px-3 py-1">{article.readTime} min read</Badge>
                      <Badge className={`px-3 py-1 ${getDifficultyColor(article.difficulty)}`}>{article.difficulty}</Badge>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full font-semibold py-3 rounded-xl transition-all duration-300" 
                    variant={article.completed ? "outline" : "default"}
                    size="sm"
                  >
                    {article.completed ? "Read Again" : "Start Reading"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Quizzes Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Knowledge Quizzes</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <Card key={quiz.id} className="hover:shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-card to-card/80 border-2 border-primary/10">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between text-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-xl">
                      <Icon icon="solar:chat-round-bold-duotone" className="w-5 h-5 text-primary" />
                    </div>
                    {quiz.title}
                  </div>
                  {quiz.completed && (
                    <div className="p-2 bg-success/10 rounded-xl">
                      <Icon icon="solar:check-circle-bold-duotone" className="w-5 h-5 text-success" />
                    </div>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{quiz.questions} questions</span>
                  {quiz.score && <span className="font-semibold">Score: {quiz.score}%</span>}
                </div>
                
                {quiz.completed && quiz.score && (
                  <Progress value={quiz.score} className="h-3" />
                )}
                
                <Button 
                  size="sm" 
                  className="w-full font-semibold py-3 rounded-xl transition-all duration-300"
                  variant={quiz.completed ? "outline" : "default"}
                >
                  {quiz.completed ? "Retake Quiz" : "Start Quiz"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationHub;