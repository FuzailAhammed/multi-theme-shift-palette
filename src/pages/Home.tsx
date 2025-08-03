import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useProducts } from '@/hooks/useApi';
import { Loader2, ShoppingBag, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ProductCard from '@/components/ProductCard';

const Home: React.FC = () => {
  const { theme } = useTheme();
  const { products, loading, error } = useProducts();

  const getLayoutClasses = () => {
    switch (theme) {
      case 'theme3':
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
      default:
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
    }
  };

  const getHeroClasses = () => {
    switch (theme) {
      case 'theme2':
        return 'bg-gradient-to-br from-background via-card to-background';
      case 'theme3':
        return 'bg-gradient-primary';
      default:
        return 'bg-gradient-to-br from-background to-muted/30';
    }
  };

  const getHeroTextClasses = () => {
    switch (theme) {
      case 'theme3':
        return 'text-white';
      default:
        return 'text-foreground';
    }
  };

  const getHeroSubtextClasses = () => {
    switch (theme) {
      case 'theme3':
        return 'text-white/80';
      default:
        return 'text-muted-foreground';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-destructive mb-4">Error: {error}</p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className={`${getHeroClasses()} rounded-xl p-8 md:p-12 text-center`}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className={`h-8 w-8 mr-3 ${theme === 'theme3' ? 'text-white' : 'text-primary'}`} />
            <h1 className={`font-heading text-4xl md:text-6xl font-bold ${getHeroTextClasses()}`}>
              Welcome to ThemeShift
            </h1>
          </div>
          
          <p className={`text-lg md:text-xl mb-8 max-w-2xl mx-auto ${getHeroSubtextClasses()}`}>
            Experience the power of dynamic theming with our multi-theme application. 
            Switch between minimalist, elegant, and colorful designs seamlessly.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Explore Products
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="font-heading text-3xl font-bold text-center mb-8">
          Amazing Features
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              title: "Dynamic Themes",
              description: "Switch between three unique themes with different layouts, fonts, and color schemes.",
              icon: "🎨"
            },
            {
              title: "Responsive Design",
              description: "Fully responsive layout that works perfectly on desktop, tablet, and mobile devices.",
              icon: "📱"
            },
            {
              title: "API Integration",
              description: "Real-time data fetching from external APIs with proper error handling and loading states.",
              icon: "🔗"
            }
          ].map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-4xl mb-2">{feature.icon}</div>
                <CardTitle className="font-heading">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section>
        <h2 className="font-heading text-3xl font-bold text-center mb-8">
          Featured Products
        </h2>
        
        {products.length > 0 ? (
          <div className={getLayoutClasses()}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products available</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;