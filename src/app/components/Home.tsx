import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { CheckCircle, Scale, Users, Award, ArrowRight } from 'lucide-react';

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Expert Legal Representation You Can Trust
              </h1>
              <p className="text-lg text-muted-foreground">
                With over 30 years of combined experience, our team of dedicated attorneys 
                fights for your rights and ensures justice is served.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link to="/contact">
                    Free Consultation
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/active-lawsuits">View Active Lawsuits</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1758518731462-d091b0b4ed0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXclMjBvZmZpY2UlMjBwcm9mZXNzaW9uYWwlMjBsYXd5ZXJ8ZW58MXx8fHwxNzgwNjYyMDMwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional legal consultation - business people signing contract"
                className="w-full h-auto rounded-lg shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Cases Won</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">30+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose LegalCounsel?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine expertise, dedication, and personalized service to deliver exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Scale className="size-12 mb-4 text-primary" />
                <CardTitle>Experienced Team</CardTitle>
                <CardDescription>
                  Our attorneys have decades of experience handling complex legal matters across multiple practice areas.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="size-12 mb-4 text-primary" />
                <CardTitle>Client-Focused Approach</CardTitle>
                <CardDescription>
                  We prioritize your needs and keep you informed throughout every step of the legal process.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Award className="size-12 mb-4 text-primary" />
                <CardTitle>Proven Track Record</CardTitle>
                <CardDescription>
                  Our success rate speaks for itself. We've recovered millions in compensation for our clients.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-muted/50">
        <div className="container px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src="https://images.unsplash.com/photo-1636652966850-5ac4d02370e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VydGhvdXNlJTIwanVzdGljZSUyMGxlZ2FsfGVufDF8fHx8MTc4MDY2MjAzMHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Courthouse representing justice and legal system"
                className="w-full h-auto rounded-lg shadow-xl object-cover"
              />
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Comprehensive Legal Services</h2>
              <p className="text-lg text-muted-foreground">
                We handle a wide range of legal matters to protect your rights and interests.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold">Personal Injury Claims</div>
                    <div className="text-sm text-muted-foreground">Auto accidents, slip and fall, wrongful death</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold">Employment Disputes</div>
                    <div className="text-sm text-muted-foreground">Wrongful termination, discrimination, harassment</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold">Medical Malpractice</div>
                    <div className="text-sm text-muted-foreground">Surgical errors, misdiagnosis, birth injuries</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold">Class Action Lawsuits</div>
                    <div className="text-sm text-muted-foreground">Consumer rights, product liability, securities fraud</div>
                  </div>
                </li>
              </ul>
              <Button asChild size="lg">
                <Link to="/active-lawsuits">
                  Explore All Cases
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it. Here's what our clients have to say.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 text-4xl">"</div>
                <p className="text-muted-foreground mb-4">
                  The team at LegalCounsel was professional, responsive, and fought tirelessly for my case. 
                  I couldn't have asked for better representation.
                </p>
                <div className="font-semibold">Sarah Johnson</div>
                <div className="text-sm text-muted-foreground">Personal Injury Client</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 text-4xl">"</div>
                <p className="text-muted-foreground mb-4">
                  Outstanding service from start to finish. They kept me informed every step of the way 
                  and secured a settlement beyond my expectations.
                </p>
                <div className="font-semibold">Michael Chen</div>
                <div className="text-sm text-muted-foreground">Employment Dispute</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 text-4xl">"</div>
                <p className="text-muted-foreground mb-4">
                  I was nervous about pursuing legal action, but the attorneys made the process smooth 
                  and stress-free. Highly recommend!
                </p>
                <div className="font-semibold">Jennifer Davis</div>
                <div className="text-sm text-muted-foreground">Medical Malpractice</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/50">
        <div className="container px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
              <p className="text-lg text-muted-foreground">
                Schedule a free consultation today and let us help you navigate your legal challenges. 
                Our experienced team is ready to fight for your rights.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link to="/contact">
                    Contact Us Now
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/active-lawsuits">Learn More</Link>
                </Button>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1618771623063-6c3faa854a61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsZWdhbCUyMGJvb2tzJTIwZ2F2ZWwlMjBsYXd8ZW58MXx8fHwxNzgwNjYyMDMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Legal books and judge's gavel representing law expertise"
                className="w-full h-auto rounded-lg shadow-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}