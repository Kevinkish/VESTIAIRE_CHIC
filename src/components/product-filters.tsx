'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Search } from 'lucide-react';

const colors = ['Beige', 'Black', 'Blue', 'Brown', 'Green', 'Gray', 'Multi', 'Orange', 'Pink', 'Purple', 'Red', 'White', 'Yellow'];
const sizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

export function ProductFilters() {
  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search products..." className="pl-10" />
      </div>
      <Accordion type="multiple" defaultValue={['price', 'colors', 'sizes']} className="w-full">
        <AccordionItem value="price">
          <AccordionTrigger className="text-base font-medium">Price</AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-4">
              <Slider
                defaultValue={[500]}
                max={1000}
                step={10}
                aria-label="Price range slider"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>$0</span>
                <span>$1000</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="colors">
          <AccordionTrigger className="text-base font-medium">Color</AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-3">
              {colors.map((color) => (
                <div key={color} className="flex items-center space-x-2">
                  <Checkbox id={`color-${color.toLowerCase()}`} />
                  <Label htmlFor={`color-${color.toLowerCase()}`} className="text-sm font-normal">
                    {color}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="sizes">
          <AccordionTrigger className="text-base font-medium">Size</AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-3">
              {sizes.map((size) => (
                <div key={size} className="flex items-center space-x-2">
                  <Checkbox id={`size-${size.toLowerCase()}`} />
                  <Label htmlFor={`size-${size.toLowerCase()}`} className="text-sm font-normal">
                    {size}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
