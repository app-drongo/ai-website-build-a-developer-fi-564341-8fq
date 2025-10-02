'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Code2, Globe, BarChart3, Clock, Database, Webhook, Key } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Sub-100ms Response Time',
      description:
        'Lightning-fast API responses with global edge caching and optimized routing for maximum performance.',
      badge: 'Performance',
    },
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description:
        'OAuth 2.0, JWT tokens, rate limiting, and SOC 2 compliance to keep your data secure.',
      badge: 'Security',
    },
    {
      icon: Code2,
      title: 'RESTful & GraphQL',
      description:
        'Choose your preferred API style with comprehensive SDKs for Python, Node.js, Go, and more.',
      badge: 'Developer Experience',
    },
    {
      icon: Globe,
      title: 'Global Edge Network',
      description: '99.99% uptime SLA with automatic failover across 15+ regions worldwide.',
      badge: 'Infrastructure',
    },
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      description:
        'Monitor API usage, track performance metrics, and debug issues with detailed request logs.',
      badge: 'Monitoring',
    },
    {
      icon: Clock,
      title: 'Auto-Scaling',
      description:
        'Handle traffic spikes from 100 to 100M requests per second with zero configuration.',
      badge: 'Scalability',
    },
    {
      icon: Database,
      title: 'Data Transformation',
      description:
        'Built-in data validation, transformation pipelines, and format conversion capabilities.',
      badge: 'Processing',
    },
    {
      icon: Webhook,
      title: 'Webhook Integration',
      description: 'Real-time event notifications with retry logic and delivery guarantees.',
      badge: 'Integration',
    },
    {
      icon: Key,
      title: 'API Key Management',
      description:
        'Granular permissions, usage quotas, and team collaboration tools for API governance.',
      badge: 'Management',
    },
  ];

  const handleStartBuilding = () => {
    window.location.href = '/dashboard';
  };

  const handleViewDocs = () => {
    window.location.href = '/documentation';
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/20">
            Developer-First Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Built for Developers,
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Scaled for Enterprise
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Apex API provides the infrastructure and tools you need to build, deploy, and scale APIs
            that power modern applications. From prototype to production in minutes.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 bg-card/50 backdrop-blur-sm"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-accent/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative pb-3">
                  <div className="flex items-start justify-between mb-3">
                    <div className="size-11 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-300">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs font-medium bg-muted/60">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative pt-0">
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
              </Card>
            );
          })}
        </div>

        {/* Performance Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">99.99%</div>
            <div className="text-sm text-muted-foreground">Uptime SLA</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">&lt;100ms</div>
            <div className="text-sm text-muted-foreground">Response Time</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">15+</div>
            <div className="text-sm text-muted-foreground">Global Regions</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">10B+</div>
            <div className="text-sm text-muted-foreground">API Calls/Month</div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Ready to Build Something Amazing?</h3>
            <p className="text-muted-foreground">
              Join thousands of developers already building with Apex API
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleStartBuilding}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
            >
              Start Building Now
            </button>
            <button
              onClick={handleViewDocs}
              className="px-8 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Explore Documentation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
