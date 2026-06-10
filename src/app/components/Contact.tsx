import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../../services/api';

import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from './ui/select';

import { toast } from 'sonner';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export function Contact() {

  const location = useLocation();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    caseType: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (location.state?.caseType) {
      setFormData(prev => ({
        ...prev,
        caseType: location.state.caseType
      }));
    }
  }, [location.state]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);
const response = await api.post("/contacts", formData);

      console.log("SUCCESS:", response.data);

      toast.success("Form submitted successfully!", {
        description: "We will contact you within 24 hours."
      });

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        caseType: '',
        message: ''
      });

    } catch (error: any) {

      console.error("Full Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);
      }

      toast.error("Failed to submit form");

    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
            <p className="text-lg text-muted-foreground">
              Get in touch with our legal team for a free consultation. We're here to help you navigate 
              your legal challenges and fight for your rights.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="container px-4 md:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>Reach out to us through any of these channels</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Phone className="size-5 text-primary mt-1 shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Phone</div>
                      <a href="tel:5551234567" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        (555) 123-4567
                      </a>
                      <div className="text-xs text-muted-foreground mt-1">Mon-Fri: 8am - 6pm</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="size-5 text-primary mt-1 shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Email</div>
                      <a href="mailto:info@legalcounsel.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        info@legalcounsel.com
                      </a>
                      <div className="text-xs text-muted-foreground mt-1">24/7 response</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="size-5 text-primary mt-1 shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Office</div>
                      <div className="text-sm text-muted-foreground">
                        123 Legal Street<br />
                        Suite 400<br />
                        New York, NY 10001
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="size-5 text-primary mt-1 shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Office Hours</div>
                      <div className="text-sm text-muted-foreground">
                        Monday - Friday: 8:00am - 6:00pm<br />
                        Saturday: 9:00am - 2:00pm<br />
                        Sunday: Closed
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2">Emergency Legal Assistance</h3>
                  <p className="text-sm opacity-90 mb-4">
                    If you need immediate legal assistance, call our 24/7 emergency hotline:
                  </p>
                  <a href="tel:5559876543" className="text-xl font-bold hover:opacity-80 transition-opacity">
                    (555) 987-6543
                  </a>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          required
                          value={formData.firstName}
                          onChange={(e) => handleChange('firstName', e.target.value)}
                          placeholder="John"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          required
                          value={formData.lastName}
                          onChange={(e) => handleChange('lastName', e.target.value)}
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="john.doe@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="caseType">Type of Case *</Label>
                      <Select value={formData.caseType} onValueChange={(value) => handleChange('caseType', value)}>
                        <SelectTrigger id="caseType">
                          <SelectValue placeholder="Select a case type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="personal-injury">Personal Injury</SelectItem>
                          <SelectItem value="auto-accident">Auto Accident</SelectItem>
                          <SelectItem value="wrongful-termination">Wrongful Termination</SelectItem>
                          <SelectItem value="discrimination">Discrimination</SelectItem>
                          <SelectItem value="harassment">Harassment</SelectItem>
                          <SelectItem value="medical-malpractice">Medical Malpractice</SelectItem>
                          <SelectItem value="class-action">Class Action</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Tell Us About Your Case *</Label>
                      <Textarea
                        id="message"
                        required
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Please provide details about your case, including dates, parties involved, and any relevant information..."
                        rows={6}
                      />
                      <p className="text-xs text-muted-foreground">
                        All information provided is confidential and protected by attorney-client privilege.
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="consent"
                        required
                        className="mt-1"
                      />
                      <Label htmlFor="consent" className="text-sm text-muted-foreground cursor-pointer">
                        I agree to the terms and conditions and consent to being contacted by LegalCounsel 
                        regarding my case. I understand that submitting this form does not create an attorney-client relationship.
                      </Label>
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>Processing...</>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 size-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/50">
        <div className="container px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">How much does a consultation cost?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We offer free initial consultations for all potential clients. During this meeting, 
                    we'll discuss your case, answer your questions, and explain your legal options at no cost.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">How long does it take to resolve a case?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    The timeline varies depending on the type of case and its complexity. Simple cases may 
                    resolve in 4-6 months, while more complex litigation can take 12-24 months or longer. 
                    We'll provide a realistic timeline during your consultation.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What if I can't afford legal fees?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Most of our cases are handled on a contingency fee basis, meaning you don't pay unless 
                    we win your case. Our fee is a percentage of the settlement or award, so there are no 
                    upfront costs.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What should I bring to my consultation?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Bring any relevant documents such as contracts, medical records, photos, correspondence, 
                    police reports, or other evidence related to your case. Also prepare a timeline of events 
                    and any questions you have.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
