import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Award, Users, Scale, TrendingUp, Shield, Heart, CheckCircle } from 'lucide-react';

export function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />
        <div className="container px-4 md:px-8 relative">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="mb-2">About LegalCounsel</Badge>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Fighting for Justice
              <span className="block mt-2 text-primary">Since 1994</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              With over three decades of experience, we've built our reputation on integrity,
              expertise, and an unwavering commitment to our clients' success.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6 rounded-2xl bg-background border hover:border-primary/50 transition-all">
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Cases Won</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-background border hover:border-primary/50 transition-all">
              <div className="text-5xl font-bold text-primary mb-2">$500M+</div>
              <div className="text-sm text-muted-foreground">Recovered</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-background border hover:border-primary/50 transition-all">
              <div className="text-5xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-background border hover:border-primary/50 transition-all">
              <div className="text-5xl font-bold text-primary mb-2">30+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="space-y-6">
              <Badge variant="outline">Our Story</Badge>
              <h2 className="text-4xl md:text-5xl font-bold">Decades of Dedicated Service</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded in 1994, LegalCounsel has grown from a small practice to one of the most
                respected law firms in the region. Our success is built on a simple principle:
                treat every client with the respect and dedication they deserve.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Over the years, we've recovered over $500 million for our clients, fought countless
                battles in courtrooms, and helped thousands of people get the justice they deserve.
                But beyond the numbers, what drives us is the knowledge that we've made a real
                difference in people's lives.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-5 text-primary" />
                  <span className="font-medium">Client-First Approach</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-5 text-primary" />
                  <span className="font-medium">Proven Track Record</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-5 text-primary" />
                  <span className="font-medium">Award-Winning Team</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl rotate-3" />
              <img
                src="https://images.unsplash.com/photo-1459499362902-55a20553e082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBsYXd5ZXIlMjB0ZWFtJTIwb2ZmaWNlJTIwbWVldGluZ3xlbnwxfHx8fDE3ODA3MjM5NjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Legal team meeting"
                className="relative w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-8">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Our Values</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What Drives Us</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and every case we take
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl">
              <CardHeader className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-500/10 flex items-center justify-center">
                  <Scale className="size-8 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-2xl">Integrity</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground leading-relaxed">
                  We operate with complete honesty and transparency, always putting our clients' interests first.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl">
              <CardHeader className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-500/10 flex items-center justify-center">
                  <Award className="size-8 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-2xl">Excellence</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground leading-relaxed">
                  We strive for excellence in every case, continuously improving our skills and knowledge.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl">
              <CardHeader className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-green-500/10 flex items-center justify-center">
                  <Heart className="size-8 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-2xl">Compassion</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground leading-relaxed">
                  We understand that behind every case is a person going through a difficult time.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl">
              <CardHeader className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 flex items-center justify-center">
                  <TrendingUp className="size-8 text-amber-600 dark:text-amber-400" />
                </div>
                <CardTitle className="text-2xl">Results</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground leading-relaxed">
                  We are committed to achieving the best possible outcomes for every client we represent.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl">
              <CardHeader className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-red-500/10 flex items-center justify-center">
                  <Users className="size-8 text-red-600 dark:text-red-400" />
                </div>
                <CardTitle className="text-2xl">Teamwork</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground leading-relaxed">
                  Our collaborative approach ensures every case benefits from our collective expertise.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-xl">
              <CardHeader className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                  <Shield className="size-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <CardTitle className="text-2xl">Protection</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground leading-relaxed">
                  We are fierce advocates who fight tirelessly to protect our clients' rights and interests.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20">
        <div className="container px-4 md:px-8">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Our Team</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Attorneys</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experienced legal professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="overflow-hidden hover:shadow-xl transition-all">
              <div className="h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
              <CardHeader>
                <CardTitle className="text-2xl">Sarah Johnson, Esq.</CardTitle>
                <p className="text-sm text-primary font-semibold">Managing Partner</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  25+ years specializing in personal injury law. Harvard Law School graduate.
                  Recovered over $150M for clients.
                </p>
                <Separator />
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">Personal Injury</Badge>
                  <Badge variant="secondary" className="text-xs">Medical Malpractice</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-all">
              <div className="h-64 bg-gradient-to-br from-green-500/20 to-teal-500/20" />
              <CardHeader>
                <CardTitle className="text-2xl">Michael Chen, Esq.</CardTitle>
                <p className="text-sm text-primary font-semibold">Senior Partner</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  20+ years in employment law. Yale Law School. Successfully tried 200+ cases
                  with 95% success rate.
                </p>
                <Separator />
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">Employment Law</Badge>
                  <Badge variant="secondary" className="text-xs">Discrimination</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-all">
              <div className="h-64 bg-gradient-to-br from-orange-500/20 to-red-500/20" />
              <CardHeader>
                <CardTitle className="text-2xl">Emily Rodriguez, Esq.</CardTitle>
                <p className="text-sm text-primary font-semibold">Partner</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  15+ years in class action litigation. Stanford Law School. Led cases recovering
                  $200M+ for plaintiffs.
                </p>
                <Separator />
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">Class Action</Badge>
                  <Badge variant="secondary" className="text-xs">Consumer Rights</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40" />
        <div className="container px-4 md:px-8 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">Our Mission</h2>
            <p className="text-2xl leading-relaxed opacity-95">
              "To provide exceptional legal representation with unwavering commitment, fighting
              tirelessly for justice and ensuring every client receives the compensation and
              respect they deserve."
            </p>
            <Separator className="bg-white/20 max-w-md mx-auto" />
            <p className="text-lg opacity-90">
              This mission guides everything we do, from our first consultation to the final verdict.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
