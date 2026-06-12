import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ArrowRight, Scale } from 'lucide-react';

export function ActiveLawsuits() {
  const lawsuits = [
    {
      id: 'auto-accident',
      title: 'Auto Accident Claims',
      image: 'https://images.unsplash.com/photo-1713623311317-d3c43a4be4cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBhY2NpZGVudCUyMGNyYXNoJTIwaW5zdXJhbmNlJTIwY2xhaW18ZW58MXx8fHwxNzgwNzIzOTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Car, truck, motorcycle accidents',
      compensation: '$50K - $500K+',
      cases: '150+ Active'
    },
    {
      id: 'wrongful-termination',
      title: 'Wrongful Termination',
      image: 'https://images.unsplash.com/photo-1551135049-8a33b5883817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxwcm9mZXNzaW9uYWwlMjBsYXd5ZXIlMjB0ZWFtJTIwb2ZmaWNlJTIwbWVldGluZ3xlbnwxfHx8fDE3ODA3MjM5NjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Illegal firing or dismissal',
      compensation: '$50K - $400K',
      cases: '75+ Active'
    },
    {
      id: 'medical-malpractice',
      title: 'Medical Malpractice',
      image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbWFscHJhY3RpY2UlMjBob3NwaXRhbCUyMGRvY3RvcnxlbnwxfHx8fDE3ODA3MjM5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Surgical errors, misdiagnosis',
      compensation: '$100K - $1M+',
      cases: '90+ Active'
    },
    {
      id: 'slip-and-fall',
      title: 'Slip and Fall',
      image: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMHByb2Zlc3Npb25hbCUyMGFncmVlbWVudHxlbnwxfHx8fDE3ODA2NjIxODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Property hazard injuries',
      compensation: '$20K - $200K',
      cases: '60+ Active'
    },
    {
      id: 'workplace-discrimination',
      title: 'Workplace Discrimination',
      image: 'https://images.unsplash.com/photo-1573164574511-73c773193279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBsYXd5ZXIlMjB0ZWFtJTIwb2ZmaWNlJTIwbWVldGluZ3xlbnwxfHx8fDE3ODA3MjM5NjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Unfair treatment at work',
      compensation: '$40K - $350K',
      cases: '85+ Active'
    },
    {
      id: 'product-liability',
      title: 'Product Liability',
      image: 'https://images.unsplash.com/photo-1597328290883-50c5787b7c7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjYXIlMjBhY2NpZGVudCUyMGNyYXNoJTIwaW5zdXJhbmNlJTIwY2xhaW18ZW58MXx8fHwxNzgwNzIzOTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Defective product injuries',
      compensation: '$30K - $300K',
      cases: '45+ Active'
    },
    {
      id: 'wrongful-death',
      title: 'Wrongful Death',
      image: 'https://images.unsplash.com/photo-1618771623063-6c3faa854a61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsZWdhbCUyMGJvb2tzJTIwZ2F2ZWwlMjBsYXd8ZW58MXx8fHwxNzgwNjYyMDMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Fatal accidents due to negligence',
      compensation: '$100K - $1M+',
      cases: '35+ Active'
    },
    {
      id: 'class-action',
      title: 'Class Action Lawsuits',
      image: 'https://images.unsplash.com/photo-1636652966850-5ac4d02370e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VydGhvdXNlJTIwanVzdGljZSUyMGxlZ2FsfGVufDF8fHx8MTc4MDY2MjAzMHww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Group lawsuits for widespread harm',
      compensation: 'Varies',
      cases: '25+ Active'
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-background via-background to-muted/30">
        <div className="container px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="mb-2">Current Cases</Badge>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Active Lawsuits
              <span className="block mt-2 text-primary">We're Fighting Now</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Browse our currently active case types and see how we can help you get the
              compensation you deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Horizontal Scroll Section */}
      <section className="py-16">
        <div className="container px-4 md:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Browse Active Cases</h2>
            <p className="text-muted-foreground">Scroll to explore all case types</p>
          </div>

          {/* Horizontal Scroll Container */}
          <div className="relative">
            <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-primary scrollbar-track-muted">
              {lawsuits.map((lawsuit) => (
                <Link
                  key={lawsuit.id}
                  to={`/active-lawsuits/${lawsuit.id}`}
                  className="flex-shrink-0 w-80 snap-start group"
                >
                  <Card className="h-full hover:shadow-2xl hover:border-primary/50 transition-all duration-300 overflow-hidden">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={lawsuit.image}
                        alt={lawsuit.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-green-500 text-white shadow-lg">
                          {lawsuit.cases}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Scale className="size-8 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{lawsuit.title}</CardTitle>
                      <CardDescription>{lawsuit.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Compensation:</span>
                        <span className="font-bold text-green-600 dark:text-green-400">
                          {lawsuit.compensation}
                        </span>
                      </div>
                      <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                        View Details
                        <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid View Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">All Active Cases</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Click on any case type to learn more about compensation, timelines, and how we can help
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {lawsuits.map((lawsuit) => (
              <Link
                key={lawsuit.id}
                to={`/active-lawsuits/${lawsuit.id}`}
                className="group"
              >
                <Card className="h-full hover:shadow-2xl hover:border-primary/50 transition-all duration-300 overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={lawsuit.image}
                      alt={lawsuit.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="bg-green-500 text-white mb-2">
                        {lawsuit.cases}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {lawsuit.title}
                    </CardTitle>
                    <CardDescription>{lawsuit.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Compensation:</span>
                      <span className="font-bold text-green-600 dark:text-green-400">
                        {lawsuit.compensation}
                      </span>
                    </div>
                    <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                      Learn More
                      <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
