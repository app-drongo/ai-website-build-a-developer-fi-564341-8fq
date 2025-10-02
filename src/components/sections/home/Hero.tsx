'use client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ArrowRight, Code2, Zap, Shield, Globe } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Hero() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/'); // Start building with Apex API
  };

  const handleSecondaryAction = () => {
    router.push('/'); // View API documentation
  };

  const handleFeatureClick = (feature: string) => {
    router.push('/'); // Explore specific feature
  };
  // ACTION_PLACEHOLDER_END

  const features = [
    {
      icon: Code2,
      title: 'RESTful & GraphQL',
      description: 'Flexible API endpoints with comprehensive SDKs',
      slug: 'endpoints',
    },
    {
      icon: Zap,
      title: 'Sub-100ms Response',
      description: 'Globally distributed edge infrastructure',
      slug: 'performance',
    },
    {
      icon: Shield,
      title: 'Enterprise Auth',
      description: 'OAuth 2.0, JWT tokens, and API key management',
      slug: 'security',
    },
    {
      icon: Globe,
      title: '99.99% Uptime SLA',
      description: 'Production-ready with automatic failover',
      slug: 'reliability',
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
              Apex API Platform
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Build with the
              <span className="text-primary"> fastest API</span>
              <br />
              in production
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Developer-first API infrastructure that scales from prototype to enterprise. Deploy
              globally in minutes with our battle-tested platform.
            </p>

            {/* Code Example */}
            <Card className="mb-8 p-4 bg-muted/50 border-muted">
              <pre className="text-sm text-foreground overflow-x-auto">
                <code>{`curl -X POST https://api.apex.dev/v1/data \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{"query": "users", "limit": 100}'`}</code>
              </pre>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="group text-base" onClick={handlePrimaryAction}>
                Start Building Free
                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base"
                onClick={handleSecondaryAction}
              >
                API Documentation
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              10,000 requests/month free • No credit card required • 30-day trial
            </p>
          </div>

          {/* Right: Features Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="p-6 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 group border-muted hover:border-primary/20"
                  onClick={() => handleFeatureClick(feature.slug)}
                >
                  <div className="mb-4 p-2 rounded-lg bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 pt-12 border-t border-muted">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">50B+</div>
              <div className="text-sm text-muted-foreground">API Calls/Month</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">15k+</div>
              <div className="text-sm text-muted-foreground">Developers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">99.99%</div>
              <div className="text-sm text-muted-foreground">Uptime SLA</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">12ms</div>
              <div className="text-sm text-muted-foreground">Avg Response</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
