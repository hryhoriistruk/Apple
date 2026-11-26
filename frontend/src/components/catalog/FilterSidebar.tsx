"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { ChevronDown, ChevronUp, X } from "lucide-react";

type FilterSectionProps = {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
};

function FilterSection({ title, children, defaultOpen = true }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-hairline pb-4 mb-4 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left font-medium mb-3 hover:text-steel transition-colors"
      >
        {title}
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      {isOpen && <div className="space-y-2">{children}</div>}
    </div>
  );
}

type CheckboxFilterProps = {
  label: string;
  count?: number;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function CheckboxFilter({ label, count, checked, onChange }: CheckboxFilterProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-hairline text-steel focus:ring-steel focus:ring-offset-0"
      />
      <span className="flex-1 text-sm text-graphite group-hover:text-steel transition-colors">
        {label}
      </span>
      {count && <span className="text-xs text-slate">({count})</span>}
    </label>
  );
}

export function FilterSidebar() {
  const [priceRange, setPriceRange] = useState([0, 150000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = [
    { id: "iphone", label: "iPhone", count: 24 },
    { id: "macbook", label: "MacBook", count: 18 },
    { id: "ipad", label: "iPad", count: 12 },
    { id: "apple-watch", label: "Apple Watch", count: 15 },
    { id: "airpods", label: "AirPods", count: 20 },
    { id: "accessories", label: "Accessories", count: 45 },
  ];

  const brands = [
    { id: "apple", label: "Apple", count: 134 },
  ];

  const colors = [
    { id: "space-gray", label: "Space Gray", count: 28 },
    { id: "silver", label: "Silver", count: 35 },
    { id: "gold", label: "Gold", count: 22 },
    { id: "rose-gold", label: "Rose Gold", count: 15 },
    { id: "midnight", label: "Midnight", count: 18 },
    { id: "starlight", label: "Starlight", count: 16 },
  ];

  const storage = [
    { id: "64gb", label: "64 GB", count: 12 },
    { id: "128gb", label: "128 GB", count: 45 },
    { id: "256gb", label: "256 GB", count: 38 },
    { id: "512gb", label: "512 GB", count: 25 },
    { id: "1tb", label: "1 TB", count: 14 },
  ];

  const hasActiveFilters =
    priceRange[0] > 0 ||
    priceRange[1] < 150000 ||
    selectedBrands.length > 0 ||
    selectedCategories.length > 0;

  const clearFilters = () => {
    setPriceRange([0, 150000]);
    setSelectedBrands([]);
    setSelectedCategories([]);
  };

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="sticky top-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-lg">Filters</h2>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X size={16} className="mr-1" />
              Clear
            </Button>
          )}
        </div>

        <FilterSection title="Price Range">
          <div className="px-2">
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={150000}
              step={1000}
              className="mb-3"
            />
            <div className="flex justify-between text-sm text-slate">
              <span>{priceRange[0].toLocaleString()} ₴</span>
              <span>{priceRange[1].toLocaleString()} ₴</span>
            </div>
          </div>
        </FilterSection>

        <FilterSection title="Category">
          {categories.map((category) => (
            <CheckboxFilter
              key={category.id}
              label={category.label}
              count={category.count}
              checked={selectedCategories.includes(category.id)}
              onChange={(checked) => {
                setSelectedCategories((prev) =>
                  checked
                    ? [...prev, category.id]
                    : prev.filter((id) => id !== category.id)
                );
              }}
            />
          ))}
        </FilterSection>

        <FilterSection title="Brand">
          {brands.map((brand) => (
            <CheckboxFilter
              key={brand.id}
              label={brand.label}
              count={brand.count}
              checked={selectedBrands.includes(brand.id)}
              onChange={(checked) => {
                setSelectedBrands((prev) =>
                  checked
                    ? [...prev, brand.id]
                    : prev.filter((id) => id !== brand.id)
                );
              }}
            />
          ))}
        </FilterSection>

        <FilterSection title="Color">
          {colors.map((color) => (
            <CheckboxFilter
              key={color.id}
              label={color.label}
              count={color.count}
              checked={false}
              onChange={() => {}}
            />
          ))}
        </FilterSection>

        <FilterSection title="Storage">
          {storage.map((item) => (
            <CheckboxFilter
              key={item.id}
              label={item.label}
              count={item.count}
              checked={false}
              onChange={() => {}}
            />
          ))}
        </FilterSection>

        <FilterSection title="Availability">
          <CheckboxFilter label="In Stock" count={98} checked={false} onChange={() => {}} />
          <CheckboxFilter label="On Sale" count={24} checked={false} onChange={() => {}} />
        </FilterSection>
      </div>
    </aside>
  );
}
