export const pricingData = {
  billingCycles: ['Monthly', 'Annual (20% Off)'],
  tiers: [
    {
      id: 'starter',
      name: 'Starter',
      monthlyPrice: '$29',
      annualPrice: '$23',
      description: 'Ideal for small agencies and startups automating daily operational workflows.',
      popular: false,
      ctaText: 'Start 14-Day Free Trial',
      features: [
        'Up to 5 Team Members',
        '2,500 AI Workflow Executions/mo',
        '50+ Standard App Integrations',
        'Standard Email Support',
        '15-Minute Sync Frequency'
      ]
    },
    {
      id: 'growth',
      name: 'Growth',
      monthlyPrice: '$79',
      annualPrice: '$63',
      description: 'Designed for fast-scaling revenue teams needing complex multi-branch logic.',
      popular: true,
      ctaText: 'Start 14-Day Free Trial',
      features: [
        'Up to 25 Team Members',
        '25,000 AI Workflow Executions/mo',
        '200+ Premium Webhook Integrations',
        '24/7 Priority Chat & Email Support',
        '1-Minute Real-Time Sync Frequency',
        'Custom Webhook Endpoints',
        'Advanced Analytics Dashboard'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthlyPrice: 'Custom',
      annualPrice: 'Custom',
      description: 'Custom security, dedicated infrastructure, and governance for large organizations.',
      popular: false,
      ctaText: 'Schedule Sales Call',
      features: [
        'Unlimited Team Members',
        'Unlimited AI Workflow Executions',
        'Dedicated Solutions Architect',
        '99.99% Uptime SLA Guarantee',
        'SOC2 Type II & HIPAA Compliance',
        'Single Sign-On (SSO / SAML)',
        'Custom Fine-Tuned AI Models'
      ]
    }
  ],
  matrix: [
    { category: 'Execution & Limits', items: [
      { name: 'Monthly Executions', starter: '2,500', growth: '25,000', enterprise: 'Unlimited' },
      { name: 'Sync Frequency', starter: '15 mins', growth: '1 min', enterprise: 'Instant Real-time' },
      { name: 'Parallel Workflows', starter: '5', growth: '50', enterprise: 'Unlimited' }
    ]},
    { category: 'Security & Governance', items: [
      { name: 'SAML / Single Sign-On', starter: '—', growth: 'Optional', enterprise: 'Included' },
      { name: 'Audit Logs & History', starter: '7 Days', growth: '90 Days', enterprise: 'Unlimited' },
      { name: 'Data Encryption', starter: 'AES-256', growth: 'AES-256', enterprise: 'AES-256 + Custom Keys' }
    ]}
  ]
};
