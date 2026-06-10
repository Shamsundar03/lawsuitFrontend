import { Link, useParams } from 'react-router';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import {
  ArrowRight,
  CheckCircle,
  DollarSign,
  Clock,
  FileText,
  Shield,
  Scale,
  AlertCircle,
  TrendingUp,
  Award
} from 'lucide-react';

interface LawsuitData {
  id: string;
  title: string;
  subtitle: string;
  heroImage: string;
  compensation: string;
  timeline: string;
  activeCases: string;
  description: string;
  whatIsIt: string;
  commonCauses: string[];
  typesOfDamages: string[];
  whyChooseUs: string[];
  process: Array<{ step: number; title: string; description: string }>;
  faq: Array<{ question: string; answer: string }>;
  caseResults: Array<{ amount: string; description: string }>;
}

const lawsuitsData: Record<string, LawsuitData> = {
  'auto-accident': {
    id: 'auto-accident',
    title: 'Auto Accident Claims',
    subtitle: 'Get Maximum Compensation for Your Car Accident Injuries',
    heroImage: 'https://images.unsplash.com/photo-1713623311317-d3c43a4be4cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    compensation: '$50,000 - $500,000+',
    timeline: '6-18 months',
    activeCases: '150+',
    description: 'Auto accidents can result in serious injuries, property damage, and financial hardship. Our experienced attorneys fight to ensure you receive full compensation for medical bills, lost wages, pain and suffering, and vehicle damage.',
    whatIsIt: 'An auto accident claim is a legal action seeking compensation from the at-fault driver or their insurance company for damages resulting from a car, truck, motorcycle, or pedestrian accident. These claims can cover medical expenses, lost income, property damage, and emotional distress.',
    commonCauses: [
      'Distracted driving (texting, phone calls)',
      'Speeding and reckless driving',
      'Drunk or impaired driving',
      'Running red lights or stop signs',
      'Failure to yield right of way',
      'Tailgating and aggressive driving',
      'Poor weather conditions',
      'Vehicle defects or mechanical failures'
    ],
    typesOfDamages: [
      'Medical expenses (past and future)',
      'Lost wages and reduced earning capacity',
      'Property damage and vehicle repairs',
      'Pain and suffering',
      'Emotional distress and trauma',
      'Permanent disability or disfigurement',
      'Loss of enjoyment of life',
      'Wrongful death damages for fatal accidents'
    ],
    whyChooseUs: [
      'Recovered $150M+ in auto accident settlements',
      'Free accident scene investigation',
      'Work with medical experts and accident reconstructionists',
      'Handle all insurance company negotiations',
      'No fees unless we win your case',
      'Available 24/7 for emergencies'
    ],
    process: [
      { step: 1, title: 'Free Case Review', description: 'Call us immediately after your accident for a free consultation' },
      { step: 2, title: 'Investigation', description: 'We gather evidence, police reports, witness statements, and medical records' },
      { step: 3, title: 'Demand Letter', description: 'We send a detailed demand to the at-fault party\'s insurance' },
      { step: 4, title: 'Negotiation', description: 'We negotiate aggressively for maximum settlement' },
      { step: 5, title: 'Litigation', description: 'If necessary, we take your case to trial' }
    ],
    faq: [
      { question: 'How long do I have to file a claim?', answer: 'Most states have a 2-3 year statute of limitations, but it\'s best to contact us immediately to preserve evidence and witness testimony.' },
      { question: 'What if I was partially at fault?', answer: 'You may still recover damages. Many states use comparative negligence, reducing your compensation by your percentage of fault.' },
      { question: 'Should I accept the insurance company\'s first offer?', answer: 'No. Initial offers are typically far below what your case is worth. Let us review it before accepting.' },
      { question: 'Will my case go to trial?', answer: 'Most cases settle out of court, but we\'re fully prepared to take your case to trial if needed for fair compensation.' }
    ],
    caseResults: [
      { amount: '$450,000', description: 'Rear-end collision causing spinal injury' },
      { amount: '$325,000', description: 'T-bone accident with multiple fractures' },
      { amount: '$275,000', description: 'Hit-and-run pedestrian accident' }
    ]
  },
  'wrongful-termination': {
    id: 'wrongful-termination',
    title: 'Wrongful Termination',
    subtitle: 'Fighting for Employees Illegally Fired from Their Jobs',
    heroImage: 'https://images.unsplash.com/photo-1551135049-8a33b5883817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    compensation: '$50,000 - $400,000',
    timeline: '6-15 months',
    activeCases: '75+',
    description: 'Losing your job unjustly can be devastating. If you were fired for illegal reasons, you have the right to fight back. We hold employers accountable for wrongful termination and help you recover lost wages, benefits, and emotional distress damages.',
    whatIsIt: 'Wrongful termination occurs when an employer fires an employee in violation of federal or state laws, employment contracts, or public policy. This includes terminations based on discrimination, retaliation, or breach of contract.',
    commonCauses: [
      'Discrimination (race, gender, age, religion, disability)',
      'Retaliation for whistleblowing',
      'Retaliation for filing workers\' comp claim',
      'Violation of employment contract',
      'Taking legally protected leave (FMLA, medical)',
      'Refusing to commit illegal acts',
      'Exercising legal rights (jury duty, voting)',
      'Reporting workplace safety violations'
    ],
    typesOfDamages: [
      'Back pay (lost wages from termination to settlement)',
      'Front pay (future lost earnings)',
      'Lost benefits (health insurance, retirement)',
      'Emotional distress',
      'Punitive damages (in cases of malicious conduct)',
      'Attorney fees and court costs',
      'Reinstatement to your position',
      'Compensation for damaged reputation'
    ],
    whyChooseUs: [
      '95% success rate in wrongful termination cases',
      'Recovered $75M+ for wrongfully terminated employees',
      'Experienced employment law specialists',
      'We handle EEOC filings and administrative processes',
      'Aggressive negotiation and litigation',
      'Contingency fee - no upfront costs'
    ],
    process: [
      { step: 1, title: 'Consultation', description: 'Review termination circumstances and employment documents' },
      { step: 2, title: 'EEOC Filing', description: 'File charge with Equal Employment Opportunity Commission if applicable' },
      { step: 3, title: 'Evidence Gathering', description: 'Collect emails, performance reviews, witness statements' },
      { step: 4, title: 'Demand & Negotiation', description: 'Present case to employer and negotiate settlement' },
      { step: 5, title: 'Lawsuit', description: 'File lawsuit if settlement cannot be reached' }
    ],
    faq: [
      { question: 'What is at-will employment?', answer: 'At-will means employers can generally fire employees for any legal reason. However, they cannot fire you for illegal reasons like discrimination or retaliation.' },
      { question: 'Do I need to file with the EEOC first?', answer: 'For discrimination claims, yes. You must file with EEOC before filing a lawsuit. We handle this process for you.' },
      { question: 'Can I be fired for complaining about my boss?', answer: 'It depends. If you\'re complaining about illegal conduct (harassment, discrimination, safety violations), you\'re protected. General complaints may not be protected.' },
      { question: 'How much is my case worth?', answer: 'It depends on your salary, length of employment, damages suffered, and strength of evidence. Most cases settle between $50K-$400K.' }
    ],
    caseResults: [
      { amount: '$385,000', description: 'Age discrimination termination of 20-year employee' },
      { amount: '$225,000', description: 'Retaliation for reporting sexual harassment' },
      { amount: '$175,000', description: 'Termination after filing workers\' comp claim' }
    ]
  },
  'medical-malpractice': {
    id: 'medical-malpractice',
    title: 'Medical Malpractice',
    subtitle: 'Holding Negligent Healthcare Providers Accountable',
    heroImage: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    compensation: '$100,000 - $1,000,000+',
    timeline: '12-30 months',
    activeCases: '90+',
    description: 'When doctors, nurses, or hospitals fail to provide proper care, the consequences can be life-altering. Our medical malpractice attorneys have the expertise and resources to take on healthcare providers and insurance companies.',
    whatIsIt: 'Medical malpractice occurs when a healthcare provider deviates from the accepted standard of care, resulting in injury or death to a patient. This includes errors by doctors, nurses, hospitals, pharmacists, and other medical professionals.',
    commonCauses: [
      'Surgical errors (wrong site, retained instruments)',
      'Misdiagnosis or delayed diagnosis',
      'Medication errors (wrong drug, dosage)',
      'Birth injuries (cerebral palsy, Erb\'s palsy)',
      'Anesthesia errors',
      'Failure to treat or monitor',
      'Improper discharge',
      'Hospital-acquired infections'
    ],
    typesOfDamages: [
      'Past and future medical expenses',
      'Lost wages and earning capacity',
      'Pain and suffering',
      'Permanent disability',
      'Loss of quality of life',
      'Wrongful death damages',
      'Punitive damages in egregious cases',
      'Costs of ongoing care and rehabilitation'
    ],
    whyChooseUs: [
      'Work with top medical experts nationwide',
      'Recovered $200M+ in medical malpractice cases',
      '30+ years of experience',
      'Access to leading medical consultants',
      'Trial-tested attorneys',
      'Resources to fight large hospital corporations'
    ],
    process: [
      { step: 1, title: 'Medical Review', description: 'Our team reviews all medical records and imaging' },
      { step: 2, title: 'Expert Analysis', description: 'Medical experts evaluate whether malpractice occurred' },
      { step: 3, title: 'Filing', description: 'We file your claim and expert affidavit' },
      { step: 4, title: 'Discovery', description: 'Depositions of doctors, nurses, and expert witnesses' },
      { step: 5, title: 'Trial or Settlement', description: 'We pursue maximum compensation through settlement or trial' }
    ],
    faq: [
      { question: 'How do I know if I have a malpractice case?', answer: 'If you suffered harm due to a healthcare provider\'s negligence that deviated from accepted medical standards, you may have a case. We offer free case reviews.' },
      { question: 'What is the statute of limitations?', answer: 'It varies by state, typically 1-3 years from the date of injury or discovery. Contact us immediately to protect your rights.' },
      { question: 'Can I sue if the treatment didn\'t work?', answer: 'Not necessarily. Malpractice requires proof that the provider was negligent, not just that the outcome was poor. We evaluate the standard of care.' },
      { question: 'How long do these cases take?', answer: 'Medical malpractice cases are complex and typically take 1-3 years. However, we work efficiently to resolve your case as quickly as possible.' }
    ],
    caseResults: [
      { amount: '$2.5M', description: 'Birth injury resulting in cerebral palsy' },
      { amount: '$1.2M', description: 'Surgical error causing permanent nerve damage' },
      { amount: '$850K', description: 'Delayed cancer diagnosis' }
    ]
  },
  // Add more lawsuit types with similar structure...
  'slip-and-fall': {
    id: 'slip-and-fall',
    title: 'Slip and Fall Accidents',
    subtitle: 'Property Owner Negligence Claims',
    heroImage: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    compensation: '$20,000 - $200,000',
    timeline: '4-12 months',
    activeCases: '60+',
    description: 'Property owners have a legal duty to maintain safe premises. When they fail and you\'re injured, we hold them accountable for medical bills, lost wages, and pain and suffering.',
    whatIsIt: 'Slip and fall cases are premises liability claims where property owners are held responsible for injuries caused by hazardous conditions on their property, such as wet floors, uneven surfaces, poor lighting, or inadequate maintenance.',
    commonCauses: [
      'Wet or slippery floors',
      'Uneven or damaged flooring',
      'Poor lighting',
      'Broken stairs or handrails',
      'Icy walkways',
      'Debris or obstacles in walkways',
      'Inadequate warning signs',
      'Defective flooring or carpeting'
    ],
    typesOfDamages: [
      'Medical expenses',
      'Lost wages',
      'Pain and suffering',
      'Permanent injuries',
      'Rehabilitation costs',
      'Loss of enjoyment of life'
    ],
    whyChooseUs: [
      'Expert investigation of accident scenes',
      'Work with safety experts',
      'Proven track record against property owners',
      'No fees unless we win'
    ],
    process: [
      { step: 1, title: 'Document Scene', description: 'Photos, witness statements, incident reports' },
      { step: 2, title: 'Medical Treatment', description: 'Document all injuries and treatments' },
      { step: 3, title: 'Claim Filing', description: 'File claim with property owner\'s insurance' },
      { step: 4, title: 'Negotiation', description: 'Negotiate for fair compensation' },
      { step: 5, title: 'Litigation', description: 'File lawsuit if needed' }
    ],
    faq: [
      { question: 'What if I was partially at fault?', answer: 'You may still recover damages under comparative negligence laws.' },
      { question: 'How do I prove the owner knew about the hazard?', answer: 'We investigate maintenance records, prior complaints, and surveillance footage.' }
    ],
    caseResults: [
      { amount: '$175,000', description: 'Slip on wet supermarket floor causing back injury' },
      { amount: '$125,000', description: 'Trip and fall on broken sidewalk' }
    ]
  }
};

export function LawsuitDetail() {
  const { lawsuitId } = useParams();
  const lawsuit = lawsuitId ? lawsuitsData[lawsuitId] : null;

  if (!lawsuit) {
    return (
      <div className="container px-4 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Lawsuit Not Found</h1>
        <Link to="/active-lawsuits">
          <Button>View All Active Lawsuits</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative h-96 overflow-hidden">
        <img src={lawsuit.heroImage} alt={lawsuit.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="absolute inset-0 flex items-center">
          <div className="container px-4 md:px-8 text-white">
            <Badge className="mb-4 bg-green-500 text-white">{lawsuit.activeCases} Active Cases</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{lawsuit.title}</h1>
            <p className="text-xl md:text-2xl mb-6 max-w-3xl">{lawsuit.subtitle}</p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <DollarSign className="size-5" />
                <span className="font-semibold">{lawsuit.compensation}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="size-5" />
                <span className="font-semibold">{lawsuit.timeline}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-8">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-1">{lawsuit.activeCases}</div>
              <div className="text-sm opacity-90">Active Cases</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">98%</div>
              <div className="text-sm opacity-90">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">{lawsuit.compensation}</div>
              <div className="text-sm opacity-90">Average Settlement</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">{lawsuit.timeline}</div>
              <div className="text-sm opacity-90">Typical Timeline</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container px-4 md:px-8">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-12">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-12">
              {/* Overview */}
              <div>
                <h2 className="text-3xl font-bold mb-4">Overview</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{lawsuit.description}</p>
              </div>

              <Separator />

              {/* What Is It */}
              <div>
                <h2 className="text-3xl font-bold mb-4">What Is {lawsuit.title}?</h2>
                <p className="text-muted-foreground leading-relaxed">{lawsuit.whatIsIt}</p>
              </div>

              <Separator />

              {/* Common Causes */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Common Causes</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {lawsuit.commonCauses.map((cause, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="size-5 text-primary mt-1 shrink-0" />
                      <span className="text-muted-foreground">{cause}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Types of Damages */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Compensation You May Recover</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {lawsuit.typesOfDamages.map((damage, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <DollarSign className="size-5 text-green-600 dark:text-green-400 mt-1 shrink-0" />
                      <span className="text-muted-foreground">{damage}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Our Process */}
              <div>
                <h2 className="text-3xl font-bold mb-8">Our Process</h2>
                <div className="space-y-6">
                  {lawsuit.process.map((step) => (
                    <div key={step.step} className="flex gap-4">
                      <div className="size-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shrink-0">
                        {step.step}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* FAQ */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  {lawsuit.faq.map((item, idx) => (
                    <Card key={idx}>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-start gap-2">
                          <AlertCircle className="size-5 text-primary mt-1 shrink-0" />
                          {item.question}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{item.answer}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <Card className="sticky top-6 border-2 border-primary">
                <CardHeader className="text-center">
                  <Badge className="mb-2 mx-auto">Free Consultation</Badge>
                  <CardTitle className="text-2xl">Ready to Fight for Your Rights?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-center text-muted-foreground">
                    Don't wait. Contact us today for a free case evaluation.
                  </p>
                  <Button asChild className="w-full" size="lg">
                    <Link to="/contact">
                      Get Free Consultation
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full" size="lg">
                    <a href="tel:5551234567">Call (555) 123-4567</a>
                  </Button>
                </CardContent>
              </Card>

              {/* Why Choose Us */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="size-5 text-primary" />
                    Why Choose Us
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {lawsuit.whyChooseUs.map((reason, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="size-4 text-primary mt-1 shrink-0" />
                      <span className="text-sm">{reason}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Settlements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="size-5 text-primary" />
                    Recent Case Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {lawsuit.caseResults.map((result, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                      <div className="font-bold text-lg text-green-600 dark:text-green-400 mb-1">
                        {result.amount}
                      </div>
                      <div className="text-sm text-muted-foreground">{result.description}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
