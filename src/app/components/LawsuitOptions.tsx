import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import {
  Car,
  Briefcase,
  Heart,
  Users,
  DollarSign,
  Shield,
  ArrowRight,
  CheckCircle,
  Star,
  Award,
  TrendingUp,
  Clock,
  Scale,
  FileText
} from 'lucide-react';

export function LawsuitOptions() {
  const lawsuitCategories = [
    {
      id: 'personal-injury',
      title: 'Personal Injury',
      icon: Car,
      description: 'Compensation for injuries caused by negligence or wrongful acts.',
      types: [
        {
          name: 'Auto Accidents',
          description: 'Car, truck, motorcycle, and pedestrian accidents',
          compensation: '$50,000 - $500,000+',
          timeline: '6-18 months'
        },
        {
          name: 'Slip and Fall',
          description: 'Injuries from hazardous property conditions',
          compensation: '$20,000 - $200,000',
          timeline: '4-12 months'
        },
        {
          name: 'Wrongful Death',
          description: 'Fatal accidents due to negligence',
          compensation: '$100,000 - $1,000,000+',
          timeline: '12-24 months'
        },
        {
          name: 'Product Liability',
          description: 'Injuries from defective products',
          compensation: '$30,000 - $300,000',
          timeline: '8-18 months'
        }
      ]
    },
    {
      id: 'employment',
      title: 'Employment Law',
      icon: Briefcase,
      description: 'Protecting employee rights in the workplace.',
      types: [
        {
          name: 'Wrongful Termination',
          description: 'Illegal firing or dismissal from employment',
          compensation: '$50,000 - $400,000',
          timeline: '6-15 months'
        },
        {
          name: 'Discrimination',
          description: 'Unfair treatment based on protected characteristics',
          compensation: '$40,000 - $350,000',
          timeline: '8-18 months'
        },
        {
          name: 'Harassment',
          description: 'Sexual harassment or hostile work environment',
          compensation: '$30,000 - $300,000',
          timeline: '6-14 months'
        },
        {
          name: 'Wage & Hour Disputes',
          description: 'Unpaid wages, overtime, or misclassification',
          compensation: '$10,000 - $200,000',
          timeline: '4-10 months'
        }
      ]
    },
    {
      id: 'medical',
      title: 'Medical Malpractice',
      icon: Heart,
      description: 'Claims against healthcare providers for negligent care.',
      types: [
        {
          name: 'Surgical Errors',
          description: 'Mistakes during surgical procedures',
          compensation: '$100,000 - $1,000,000+',
          timeline: '12-30 months'
        },
        {
          name: 'Misdiagnosis',
          description: 'Failure to properly diagnose medical conditions',
          compensation: '$75,000 - $750,000',
          timeline: '10-24 months'
        },
        {
          name: 'Birth Injuries',
          description: 'Injuries to mother or baby during childbirth',
          compensation: '$150,000 - $2,000,000+',
          timeline: '15-36 months'
        },
        {
          name: 'Medication Errors',
          description: 'Wrong prescription or dosage',
          compensation: '$50,000 - $500,000',
          timeline: '8-18 months'
        }
      ]
    },
    {
      id: 'class-action',
      title: 'Class Action',
      icon: Users,
      description: 'Group lawsuits for widespread harm or violations.',
      types: [
        {
          name: 'Consumer Rights',
          description: 'False advertising, fraud, defective products',
          compensation: 'Varies - $1,000 - $50,000',
          timeline: '18-48 months'
        },
        {
          name: 'Securities Fraud',
          description: 'Investment losses due to misrepresentation',
          compensation: 'Varies - $5,000 - $100,000+',
          timeline: '24-60 months'
        },
        {
          name: 'Data Breach',
          description: 'Unauthorized access to personal information',
          compensation: 'Varies - $500 - $10,000',
          timeline: '12-36 months'
        },
        {
          name: 'Environmental Damage',
          description: 'Pollution or contamination affecting communities',
          compensation: 'Varies - $10,000 - $100,000+',
          timeline: '24-72 months'
        }
      ]
    }
  ];

  return (
    <div className="w-full">
      {/* Premium Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />
        <div className="container px-4 md:px-8 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-background/50 backdrop-blur-sm">
              <Star className="size-4 text-primary fill-primary" />
              <span className="text-sm font-medium">Premium Legal Services</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              Expert Legal Representation
              <span className="block mt-2 bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
                Across All Practice Areas
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Our award-winning attorneys deliver exceptional results through strategic expertise,
              unwavering dedication, and personalized attention to every case.
            </p>
            <div className="flex flex-wrap justify-center gap-8 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <div className="text-3xl font-bold">$500M+</div>
                <div className="text-sm text-muted-foreground">Recovered</div>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <div className="text-3xl font-bold">30+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Practice Areas */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-8">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Our Expertise</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Practice Areas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose your case type to explore detailed information and compensation ranges
            </p>
          </div>

          <Tabs defaultValue="personal-injury" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-16 h-auto p-2 bg-background/50 backdrop-blur-sm border">
              {lawsuitCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex flex-col items-center gap-3 py-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
                >
                  <div className="size-12 rounded-full bg-background/10 flex items-center justify-center">
                    <category.icon className="size-6" />
                  </div>
                  <span className="text-sm font-semibold">{category.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {lawsuitCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-12">
                {/* Category Header with Image */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
                  <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                      <category.icon className="size-5" />
                      <span className="text-sm font-semibold">{category.title}</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight">{category.title} Expertise</h2>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                      {category.description}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2">
                        <Award className="size-5 text-primary" />
                        <span className="text-sm font-medium">Award-Winning Team</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="size-5 text-primary" />
                        <span className="text-sm font-medium">No Win, No Fee</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="size-5 text-primary" />
                        <span className="text-sm font-medium">Maximum Compensation</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl -rotate-3" />
                    <img
                      src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMHByb2Zlc3Npb25hbCUyMGFncmVlbWVudHxlbnwxfHx8fDE3ODA2NjIxODF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Professional legal consultation"
                      className="relative w-full h-96 object-cover rounded-2xl shadow-2xl"
                    />
                  </div>
                </div>

                {/* Premium Case Cards */}
                <div className="grid md:grid-cols-2 gap-8">
                  {category.types.map((type, index) => (
                    <Card key={index} className="group hover:shadow-2xl hover:border-primary/50 transition-all duration-300 overflow-hidden bg-gradient-to-br from-background to-muted/20">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
                      <CardHeader className="space-y-4 relative">
                        <div className="flex items-start justify-between">
                          <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            <Scale className="size-6" />
                          </div>
                          <Badge className="bg-background/50 backdrop-blur-sm border" variant="outline">
                            <Clock className="size-3 mr-1" />
                            {type.timeline}
                          </Badge>
                        </div>
                        <div>
                          <CardTitle className="text-2xl mb-2">{type.name}</CardTitle>
                          <CardDescription className="text-base leading-relaxed">{type.description}</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6 relative">
                        <Separator />
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <div className="size-10 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                              <DollarSign className="size-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-muted-foreground mb-1">Typical Compensation</div>
                              <div className="text-lg font-bold">{type.compensation}</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="size-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                              <FileText className="size-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-muted-foreground mb-1">Case Evaluation</div>
                              <div className="text-sm">Free initial consultation included</div>
                            </div>
                          </div>
                        </div>
                        <Separator />
                        <div className="flex gap-3">
                          <Button asChild className="flex-1 group-hover:bg-primary group-hover:text-primary-foreground">
                            <Link to="/contact">
                              Start Your Case
                              <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Premium Process Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
        <div className="container px-4 md:px-8 relative">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Our Process</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Your Path to Justice</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A transparent, strategic approach designed to maximize your compensation
              and minimize your stress throughout the legal process.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="relative">
              <div className="text-center space-y-6 p-8 rounded-2xl bg-background border hover:border-primary/50 hover:shadow-xl transition-all group">
                <div className="relative inline-flex">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center text-3xl font-bold mx-auto shadow-lg group-hover:scale-110 transition-transform">
                    1
                  </div>
                  <div className="absolute -top-2 -right-2">
                    <div className="size-8 rounded-full bg-green-500 flex items-center justify-center">
                      <CheckCircle className="size-5 text-white" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Free Consultation</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Meet with our senior attorneys to discuss your case. No fees, no obligations - just expert guidance.
                  </p>
                </div>
                <div className="pt-4 border-t">
                  <div className="text-xs font-medium text-primary">30-60 minutes</div>
                </div>
              </div>
              {/* Connector Line */}
              <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
            </div>

            <div className="relative">
              <div className="text-center space-y-6 p-8 rounded-2xl bg-background border hover:border-primary/50 hover:shadow-xl transition-all group">
                <div className="relative inline-flex">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center text-3xl font-bold mx-auto shadow-lg group-hover:scale-110 transition-transform">
                    2
                  </div>
                  <div className="absolute -top-2 -right-2">
                    <div className="size-8 rounded-full bg-blue-500 flex items-center justify-center">
                      <FileText className="size-5 text-white" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Case Evaluation</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Comprehensive review of your case with detailed analysis and strategic planning for optimal results.
                  </p>
                </div>
                <div className="pt-4 border-t">
                  <div className="text-xs font-medium text-primary">1-3 business days</div>
                </div>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
            </div>

            <div className="relative">
              <div className="text-center space-y-6 p-8 rounded-2xl bg-background border hover:border-primary/50 hover:shadow-xl transition-all group">
                <div className="relative inline-flex">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center text-3xl font-bold mx-auto shadow-lg group-hover:scale-110 transition-transform">
                    3
                  </div>
                  <div className="absolute -top-2 -right-2">
                    <div className="size-8 rounded-full bg-amber-500 flex items-center justify-center">
                      <Shield className="size-5 text-white" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Investigation</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Thorough evidence gathering, witness interviews, and expert consultations to build your strongest case.
                  </p>
                </div>
                <div className="pt-4 border-t">
                  <div className="text-xs font-medium text-primary">Ongoing process</div>
                </div>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
            </div>

            <div className="relative">
              <div className="text-center space-y-6 p-8 rounded-2xl bg-background border hover:border-primary/50 hover:shadow-xl transition-all group">
                <div className="relative inline-flex">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center text-3xl font-bold mx-auto shadow-lg group-hover:scale-110 transition-transform">
                    4
                  </div>
                  <div className="absolute -top-2 -right-2">
                    <div className="size-8 rounded-full bg-green-500 flex items-center justify-center">
                      <Award className="size-5 text-white" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Resolution</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Strategic negotiation or aggressive court representation to secure maximum compensation for you.
                  </p>
                </div>
                <div className="pt-4 border-t">
                  <div className="text-xs font-medium text-primary">Settlement or trial</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Benefits Section */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">Why Choose Us</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                The LegalCounsel Advantage
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Experience the difference that premium legal representation makes
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl group bg-gradient-to-br from-background to-background">
                <CardHeader className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <DollarSign className="size-8 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle className="text-xl">No Win, No Fee</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    Zero upfront costs. We work on pure contingency - you only pay when we secure your compensation.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl group bg-gradient-to-br from-background to-background">
                <CardHeader className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Award className="size-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl">Award-Winning Team</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    30+ years of combined experience with a proven track record of multi-million dollar settlements.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl group bg-gradient-to-br from-background to-background">
                <CardHeader className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Users className="size-8 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle className="text-xl">Personalized Service</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    Direct access to your attorney, not assistants. We treat every case with white-glove attention.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl group bg-gradient-to-br from-background to-background">
                <CardHeader className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <TrendingUp className="size-8 text-amber-600 dark:text-amber-400" />
                  </div>
                  <CardTitle className="text-xl">Maximum Compensation</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    Aggressive negotiation and litigation strategies to maximize your settlement or verdict.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl group bg-gradient-to-br from-background to-background">
                <CardHeader className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-red-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Clock className="size-8 text-red-600 dark:text-red-400" />
                  </div>
                  <CardTitle className="text-xl">24/7 Availability</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    Round-the-clock support with guaranteed response within 24 hours, including weekends.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl group bg-gradient-to-br from-background to-background">
                <CardHeader className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Shield className="size-8 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <CardTitle className="text-xl">Trial Ready</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    Fully prepared to take your case to trial when settlement offers fall short of justice.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Premium CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40" />

        <div className="container px-4 md:px-8 relative">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 text-primary-foreground">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-6">
                    <Star className="size-4 fill-white" />
                    <span className="text-sm font-medium">Start Your Journey to Justice</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                    Don't Face Legal Challenges Alone
                  </h2>
                  <p className="text-xl opacity-90 leading-relaxed">
                    Every moment counts when it comes to protecting your rights. Get expert legal guidance today.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-white/20 flex items-center justify-center">
                      <CheckCircle className="size-5" />
                    </div>
                    <span className="text-lg">Free consultation with no obligations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-white/20 flex items-center justify-center">
                      <CheckCircle className="size-5" />
                    </div>
                    <span className="text-lg">No upfront fees or hidden costs</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-white/20 flex items-center justify-center">
                      <CheckCircle className="size-5" />
                    </div>
                    <span className="text-lg">Same-day case evaluation available</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Button asChild size="lg" variant="secondary" className="text-lg px-8 shadow-2xl hover:shadow-xl">
                    <Link to="/contact">
                      Schedule Free Consultation
                      <ArrowRight className="ml-2 size-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="text-lg px-8 border-2 border-white text-white hover:bg-white hover:text-primary">
                    <a href="tel:5551234567" className="flex items-center gap-2">
                      <div className="size-8 rounded-full bg-white/20 flex items-center justify-center">
                        <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      Call (555) 123-4567
                    </a>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl rotate-3" />
                <Card className="relative bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-0 shadow-2xl">
                  <CardHeader className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge className="bg-green-500 text-white">Available Now</Badge>
                      <div className="flex -space-x-2">
                        <div className="size-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border-2 border-white" />
                        <div className="size-10 rounded-full bg-gradient-to-br from-green-500 to-teal-500 border-2 border-white" />
                        <div className="size-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 border-2 border-white" />
                      </div>
                    </div>
                    <CardTitle className="text-2xl">Our Expert Legal Team Is Ready</CardTitle>
                    <CardDescription className="text-base">
                      Join thousands of satisfied clients who trusted us with their cases
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <Separator />
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center p-4 rounded-xl bg-muted/50">
                        <div className="text-3xl font-bold text-primary mb-1">98%</div>
                        <div className="text-xs text-muted-foreground">Success Rate</div>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-muted/50">
                        <div className="text-3xl font-bold text-primary mb-1">$500M+</div>
                        <div className="text-xs text-muted-foreground">Recovered</div>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <div className="size-12 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                        <Shield className="size-6 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1">100% Confidential</div>
                        <div className="text-sm text-muted-foreground">Your information is protected by attorney-client privilege</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
