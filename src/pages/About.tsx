import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Palette, Code, Smartphone, Zap } from 'lucide-react';

const About: React.FC = () => {
  const { theme } = useTheme();

  const technologies = [
    { name: 'React', description: 'Modern UI framework', icon: '⚛️' },
    { name: 'TypeScript', description: 'Type-safe development', icon: '📘' },
    { name: 'Tailwind CSS', description: 'Utility-first styling', icon: '🎨' },
    { name: 'Context API', description: 'State management', icon: '🔄' },
  ];

  const features = [
    {
      icon: Palette,
      title: 'Multi-Theme Support',
      description: 'Three distinct themes with different layouts, typography, and color schemes.'
    },
    {
      icon: Code,
      title: 'Modern Architecture',
      description: 'Built with React, TypeScript, and modern web development best practices.'
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Optimized for all devices with fluid layouts and touch-friendly interactions.'
    },
    {
      icon: Zap,
      title: 'Performance Optimized',
      description: 'Fast loading times with optimized assets and efficient state management.'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">
          About ThemeShift
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          ThemeShift is a demonstration of advanced theming capabilities in modern web applications. 
          It showcases how different themes can completely transform not just the visual appearance, 
          but also the layout structure and user experience of an application.
        </p>
      </section>

      {/* Current Theme Info */}
      <section>
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="font-heading text-center">
              Currently Using: {
                theme === 'theme1' ? 'Minimalist Theme' :
                theme === 'theme2' ? 'Dark Elegant Theme' :
                'Colorful Theme'
              }
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-4">
              {theme === 'theme1' && 'Clean, minimal design with focus on typography and whitespace.'}
              {theme === 'theme2' && 'Sophisticated dark theme with sidebar navigation and serif fonts.'}
              {theme === 'theme3' && 'Vibrant, playful design with colorful gradients and custom fonts.'}
            </p>
            <div className="flex justify-center gap-2">
              <div className="w-4 h-4 bg-primary rounded-full"></div>
              <div className="w-4 h-4 bg-secondary rounded-full"></div>
              <div className="w-4 h-4 bg-accent rounded-full"></div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Features Grid */}
      <section>
        <h2 className="font-heading text-3xl font-bold text-center mb-8">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300">
              <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                <feature.icon className="h-8 w-8 text-primary mr-3" />
                <CardTitle className="font-heading">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section>
        <h2 className="font-heading text-3xl font-bold text-center mb-8">
          Built With
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {technologies.map((tech, index) => (
            <Card key={index} className="text-center hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <div className="text-3xl mb-2">{tech.icon}</div>
                <h3 className="font-heading font-semibold mb-1">{tech.name}</h3>
                <p className="text-sm text-muted-foreground">{tech.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-muted/30 rounded-xl p-8">
        <h2 className="font-heading text-2xl font-bold mb-4">
          Experience All Themes
        </h2>
        <p className="text-muted-foreground mb-6">
          Try switching between different themes using the dropdown in the header to see how dramatically the application can change.
        </p>
        <Button size="lg">
          Switch Theme Now
        </Button>
      </section>
    </div>
  );
};

export default About;