'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  sectionTitle: 'Choose Your Financing Solution',
  sectionSubtitle: 'Flexible plans designed to scale with your business growth',
  billingToggle: {
    monthly: 'Monthly',
    annual: 'Annual',
  },
  annualDiscount: 'Save 20%',
  plans: [
    {
      name: 'Starter',
      description: 'Perfect for small businesses getting started',
      monthlyPrice: 49,
      annualPrice: 39,
      currency: '$',
      period: 'month',
      popular: false,
      features: [
        'Up to $50K financing applications',
        'Basic credit analysis',
        'Email support',
        'Standard processing time',
      ],
      ctaText: 'Start Free Trial',
      ctaHref: '/signup/starter',
    },
    {
      name: 'Professional',
      description: 'Ideal for growing businesses with higher volume',
      monthlyPrice: 149,
      annualPrice: 119,
      currency: '$',
      period: 'month',
      popular: true,
      features: [
        'Up to $500K financing applications',
        'Advanced AI credit scoring',
        'Priority phone & email support',
        'Fast-track processing',
        'Custom reporting dashboard',
        'API access',
      ],
      ctaText: 'Get Started',
      ctaHref: '/signup/professional',
    },
    {
      name: 'Enterprise',
      description: 'For large organizations with complex needs',
      monthlyPrice: 499,
      annualPrice: 399,
      currency: '$',
      period: 'month',
      popular: false,
      features: [
        'Unlimited financing applications',
        'White-label solutions',
        'Dedicated account manager',
        '24/7 priority support',
        'Advanced analytics & insights',
        'Custom integrations',
        'Compliance management tools',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact/enterprise',
    },
  ],
  moneyBackGuarantee: '30-day money-back guarantee',
  additionalInfo: 'All plans include free onboarding and training',
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isAnnual, setIsAnnual] = useState(false);

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  return (
    <section id="pricing" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
              <span data-editable="billingToggle.monthly">{config.billingToggle.monthly}</span>
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              role="switch"
              aria-checked={isAnnual}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-primary transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-sm ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
                <span data-editable="billingToggle.annual">{config.billingToggle.annual}</span>
              </span>
              <Badge variant="secondary" className="text-xs">
                <span data-editable="annualDiscount">{config.annualDiscount}</span>
              </Badge>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative ${
                plan.popular
                  ? 'border-primary bg-card shadow-lg scale-105'
                  : 'border-border bg-card'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-3 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <h3 className="text-xl font-semibold mb-2">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>

                <div className="mb-4">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-3xl font-bold">
                      <span data-editable={`plans[${idx}].currency`}>{plan.currency}</span>
                      <span
                        data-editable={`plans[${idx}].${isAnnual ? 'annualPrice' : 'monthlyPrice'}`}
                      >
                        {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                      </span>
                    </span>
                    <span className="text-muted-foreground">
                      /<span data-editable={`plans[${idx}].period`}>{plan.period}</span>
                    </span>
                  </div>
                  {isAnnual && (
                    <p className="text-sm text-muted-foreground mt-1">Billed annually</p>
                  )}
                </div>

                <Button
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  className={
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90 w-full'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/90 w-full'
                  }
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">
                        <span data-editable={`plans[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer Info */}
        <div className="text-center mt-12 space-y-2">
          <p className="text-sm text-muted-foreground">
            <span data-editable="moneyBackGuarantee">{config.moneyBackGuarantee}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            <span data-editable="additionalInfo">{config.additionalInfo}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
