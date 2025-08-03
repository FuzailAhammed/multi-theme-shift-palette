import React from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Product } from '@/hooks/useApi';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 h-full flex flex-col">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden rounded-t-lg bg-muted/20">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded-full text-sm font-medium">
            ${product.price}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-card flex-1 flex flex-col">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2 line-clamp-2">
          {product.title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-3">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.rating.rate}</span>
            <span className="text-xs text-muted-foreground">({product.rating.count})</span>
          </div>
          
          <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
            {product.category}
          </span>
        </div>
      </CardContent>
      
      <CardFooter className="p-card pt-0">
        <Button className="w-full">
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;