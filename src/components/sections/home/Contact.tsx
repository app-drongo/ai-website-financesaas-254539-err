'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, Clock, Send, MapPin } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Ready to Transform Your Financing?',
  subtitle: 'Get in touch with our team to discuss your business needs',
  responseTime: "We'll respond within 24 hours",
  alternativeContact: 'Prefer to call? Our sales team is available Monday-Friday, 9 AM - 6 PM EST',
  formTitle: 'Send us a message',
  namePlaceholder: 'Your full name',
  emailPlaceholder: 'your.email@company.com',
  companyPlaceholder: 'Your company name',
  messagePlaceholder: 'Tell us about your financing needs...',
  submitText: 'Send Message',
  contactInfo: [
    {
      icon: 'Mail',
      label: 'Email',
      value: 'sales@financeapp.com',
      description: 'For general inquiries',
    },
    {
      icon: 'Phone',
      label: 'Phone',
      value: '+1 (555) 123-4567',
      description: 'Sales & Support',
    },
    {
      icon: 'MapPin',
      label: 'Office',
      value: 'New York, NY',
      description: 'Headquarters',
    },
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Reset form
    setFormData({ name: '', email: '', company: '', message: '' });
    setIsSubmitting(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Mail':
        return <Mail className="h-5 w-5" />;
      case 'Phone':
        return <Phone className="h-5 w-5" />;
      case 'MapPin':
        return <MapPin className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <div className="flex items-center justify-center gap-2 text-primary">
            <Clock className="h-5 w-5" />
            <span data-editable="responseTime" className="font-medium">
              {config.responseTime}
            </span>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6">
                <span data-editable="formTitle">{config.formTitle}</span>
              </h3>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="6941ba735d964c98e411fb9c"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder={config.namePlaceholder}
                      value={formData.name}
                      onChange={e => handleInputChange('name', e.target.value)}
                      required
                      className="bg-background text-foreground border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder={config.emailPlaceholder}
                      value={formData.email}
                      onChange={e => handleInputChange('email', e.target.value)}
                      required
                      className="bg-background text-foreground border-border"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder={config.companyPlaceholder}
                    value={formData.company}
                    onChange={e => handleInputChange('company', e.target.value)}
                    className="bg-background text-foreground border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder={config.messagePlaceholder}
                    value={formData.message}
                    onChange={e => handleInputChange('message', e.target.value)}
                    required
                    rows={5}
                    className="bg-background text-foreground border-border resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      <span data-editable="submitText">{config.submitText}</span>
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="space-y-6">
              {config.contactInfo.map((info, idx) => (
                <Card key={idx} className="bg-muted text-muted-foreground">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                        {getIcon(info.icon)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">
                          <span data-editable={`contactInfo[${idx}].label`}>{info.label}</span>
                        </h4>
                        <p className="text-lg font-medium text-foreground mb-1">
                          <span data-editable={`contactInfo[${idx}].value`}>{info.value}</span>
                        </p>
                        <p className="text-sm">
                          <span data-editable={`contactInfo[${idx}].description`}>
                            {info.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-accent text-accent-foreground">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 mt-1 text-primary" />
                  <p className="text-sm leading-relaxed">
                    <span data-editable="alternativeContact">{config.alternativeContact}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
