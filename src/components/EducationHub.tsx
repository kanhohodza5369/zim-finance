import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Icon } from "@iconify/react";
import EducationArticle from "./EducationArticle";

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
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);
  const [readingProgress, setReadingProgress] = useState<{ [key: string]: number }>({});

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

  const getArticleContent = (articleId: string) => {
    const contentMap: { [key: string]: string } = {
      '1': `
        <h3>Why You Need an Emergency Fund</h3>
        <p>An emergency fund is your financial safety net. In Zimbabwe's dynamic economic environment, having readily available cash can protect you from unexpected expenses like medical bills, job loss, or urgent home repairs.</p>
        
        <h3>How Much Should You Save?</h3>
        <p>Financial experts recommend saving 3-6 months of living expenses. In Zimbabwe, consider starting with $300-500 USD equivalent and gradually building up.</p>
        
        <h3>Where to Keep Your Emergency Fund</h3>
        <ul>
          <li><strong>USD Savings Account:</strong> Most stable option against inflation</li>
          <li><strong>Mobile Money Wallets:</strong> EcoCash, OneMoney for easy access</li>
          <li><strong>Treasury Bills:</strong> For larger amounts (minimum $100)</li>
        </ul>
        
        <h3>Building Your Fund Step by Step</h3>
        <ol>
          <li>Start with $10-20 per month, whatever you can afford</li>
          <li>Automate transfers to your emergency fund</li>
          <li>Use windfalls (bonuses, gifts) to boost your fund</li>
          <li>Keep it separate from your regular savings</li>
        </ol>
        
        <h3>Pro Tips for Zimbabweans</h3>
        <p>Consider diversifying across multiple platforms and currencies to protect against economic volatility. Keep some cash at home for emergencies when digital systems might be unavailable.</p>
      `,
      '2': `
        <h3>Understanding Zimbabwe's Economic Landscape</h3>
        <p>Zimbabwe has experienced significant economic challenges, including hyperinflation periods. Understanding these dynamics helps you make better financial decisions.</p>
        
        <h3>Current Currency Situation</h3>
        <p>Zimbabwe uses multiple currencies including USD, ZAR, and the local ZWL. Each has different stability levels and acceptance rates.</p>
        
        <h3>Inflation Protection Strategies</h3>
        <ul>
          <li><strong>USD Holdings:</strong> Most stable store of value</li>
          <li><strong>Real Assets:</strong> Property, equipment that retain value</li>
          <li><strong>Skills Investment:</strong> Education and training appreciate over time</li>
          <li><strong>Income Diversification:</strong> Multiple income streams reduce risk</li>
        </ul>
        
        <h3>Practical Tips</h3>
        <ol>
          <li>Monitor official inflation rates and adjust budgets accordingly</li>
          <li>Avoid holding large amounts in depreciating currencies</li>
          <li>Invest in assets that appreciate with inflation</li>
          <li>Keep receipts to track real price changes</li>
        </ol>
        
        <h3>Smart Shopping During High Inflation</h3>
        <p>Buy non-perishable essentials in bulk when prices are stable, compare prices across different payment methods, and consider group buying with neighbors or family.</p>
      `,
      '3': `
        <h3>Mobile Money in Zimbabwe</h3>
        <p>Mobile money platforms like EcoCash, OneMoney, and Telecash have revolutionized banking in Zimbabwe, providing financial services to millions.</p>
        
        <h3>Platform Comparison</h3>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr style="background: #f5f5f5;">
            <th style="padding: 10px; border: 1px solid #ddd;">Platform</th>
            <th style="padding: 10px; border: 1px solid #ddd;">Network</th>
            <th style="padding: 10px; border: 1px solid #ddd;">Key Features</th>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;">EcoCash</td>
            <td style="padding: 10px; border: 1px solid #ddd;">Econet</td>
            <td style="padding: 10px; border: 1px solid #ddd;">Largest network, international transfers</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;">OneMoney</td>
            <td style="padding: 10px; border: 1px solid #ddd;">NetOne</td>
            <td style="padding: 10px; border: 1px solid #ddd;">Lower fees, good for small transactions</td>
          </tr>
        </table>
        
        <h3>Security Best Practices</h3>
        <ul>
          <li><strong>PIN Security:</strong> Use unique, non-obvious PINs</li>
          <li><strong>Transaction Limits:</strong> Set daily limits you're comfortable with</li>
          <li><strong>Account Monitoring:</strong> Check balances regularly</li>
          <li><strong>Fraud Prevention:</strong> Never share PINs or account details</li>
        </ul>
        
        <h3>Cost Management</h3>
        <p>Understand fee structures for different transaction types. Bulk transactions often have better rates than multiple small ones.</p>
        
        <h3>Integration with Banking</h3>
        <p>Link mobile money to bank accounts for easier cash flow management and access to additional financial services.</p>
      `,
      '4': `
        <h3>Starting a Business in Zimbabwe</h3>
        <p>Entrepreneurship offers opportunities to build wealth and create employment in Zimbabwe's growing economy.</p>
        
        <h3>Business Registration Process</h3>
        <ol>
          <li><strong>Choose Business Type:</strong> Sole trader, partnership, or company</li>
          <li><strong>Register with ZIMRA:</strong> Get tax clearance</li>
          <li><strong>Municipal License:</strong> Operating permit from local council</li>
          <li><strong>Industry Permits:</strong> Sector-specific licenses if required</li>
        </ol>
        
        <h3>Funding Your Business</h3>
        <ul>
          <li><strong>Personal Savings:</strong> Bootstrap with your own funds</li>
          <li><strong>Family & Friends:</strong> Initial investment from your network</li>
          <li><strong>Microfinance:</strong> Small loans from institutions like FINCA</li>
          <li><strong>Development Finance:</strong> SEDCO, CBZ, and other development banks</li>
        </ul>
        
        <h3>Popular Business Ideas</h3>
        <ul>
          <li>Mobile money agency</li>
          <li>Agricultural value addition</li>
          <li>Digital services (web design, social media)</li>
          <li>Import/export trading</li>
          <li>Retail and distribution</li>
        </ul>
        
        <h3>Financial Management</h3>
        <p>Keep detailed records, separate business and personal finances, understand tax obligations, and plan for seasonal variations in income.</p>
        
        <h3>Growth Strategies</h3>
        <p>Focus on customer service, build strong supplier relationships, invest in marketing, and always look for ways to add value to your products or services.</p>
      `,
      '5': `
        <h3>Student Budget Management</h3>
        <p>Managing finances as a student in Zimbabwe requires careful planning and smart spending habits to make your money stretch further.</p>
        
        <h3>Creating Your Student Budget</h3>
        <h4>Essential Expenses:</h4>
        <ul>
          <li>Tuition fees and registration</li>
          <li>Accommodation (on-campus or private)</li>
          <li>Food and groceries</li>
          <li>Transportation</li>
          <li>Academic materials (books, stationery)</li>
        </ul>
        
        <h4>Discretionary Spending:</h4>
        <ul>
          <li>Entertainment and social activities</li>
          <li>Clothing and personal items</li>
          <li>Technology and gadgets</li>
        </ul>
        
        <h3>Money-Saving Tips</h3>
        <ul>
          <li><strong>Cook at Home:</strong> Meal prep and bulk cooking save significantly</li>
          <li><strong>Share Resources:</strong> Split textbook costs with classmates</li>
          <li><strong>Student Discounts:</strong> Use student ID for discounts</li>
          <li><strong>Public Transport:</strong> More economical than private transport</li>
        </ul>
        
        <h3>Earning While Studying</h3>
        <ul>
          <li>Part-time tutoring</li>
          <li>Freelance writing or design</li>
          <li>Campus jobs (library, admin)</li>
          <li>Online surveys and micro-tasks</li>
        </ul>
        
        <h3>Building Credit History</h3>
        <p>Start building your financial profile early with a student bank account and responsible spending habits.</p>
      `,
      '6': `
        <h3>Treasury Bills: A Safe Investment Option</h3>
        <p>Treasury Bills (T-Bills) are short-term government securities that offer a safe way to earn returns in Zimbabwe's financial market.</p>
        
        <h3>What Are Treasury Bills?</h3>
        <p>T-Bills are short-term debt securities issued by the government, typically for 30, 60, 91, or 182 days. They're considered very safe because they're backed by the government.</p>
        
        <h3>How T-Bills Work</h3>
        <ol>
          <li><strong>Purchase at Discount:</strong> Buy below face value</li>
          <li><strong>Hold to Maturity:</strong> Keep until expiry date</li>
          <li><strong>Receive Full Value:</strong> Get face value back plus interest</li>
        </ol>
        
        <h3>Current Market in Zimbabwe</h3>
        <ul>
          <li><strong>Minimum Investment:</strong> Usually $100 USD</li>
          <li><strong>Interest Rates:</strong> Vary based on economic conditions</li>
          <li><strong>Currency:</strong> Available in USD and ZWL</li>
          <li><strong>Purchase Points:</strong> Banks, discount houses, RBZ auctions</li>
        </ul>
        
        <h3>Advantages</h3>
        <ul>
          <li>Very low risk</li>
          <li>Predictable returns</li>
          <li>Liquid market</li>
          <li>No management fees</li>
        </ul>
        
        <h3>Considerations</h3>
        <ul>
          <li>Returns may not always beat inflation</li>
          <li>Money is tied up for the term</li>
          <li>Currency risk in multi-currency environment</li>
        </ul>
        
        <h3>Getting Started</h3>
        <p>Contact your bank's treasury department or visit the Reserve Bank of Zimbabwe website for current auction schedules and rates.</p>
      `
    };
    
    return contentMap[articleId] || '<p>Article content not found.</p>';
  };

  if (selectedArticle) {
    const article = articles.find(a => a.id === selectedArticle);
    return (
      <EducationArticle
        title={article?.title || ''}
        content={getArticleContent(selectedArticle)}
        readingProgress={readingProgress[selectedArticle] || 0}
        onBack={() => setSelectedArticle(null)}
      />
    );
  }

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
                    onClick={() => setSelectedArticle(article.id)}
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