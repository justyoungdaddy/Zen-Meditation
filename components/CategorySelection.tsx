
import React from 'react';
import { Category } from '../types';
import { CATEGORY_DETAILS } from '../constants';

interface CategorySelectionProps {
  onSelectCategory: (category: Category) => void;
}

const CategoryCard: React.FC<{
  details: { title: string; description: string; image: string };
  onClick: () => void;
}> = ({ details, onClick }) => (
  <div
    className="group relative w-full h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-1"
    onClick={onClick}
  >
    <img src={details.image} alt={details.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300"></div>
    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white text-center">
      <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-wide">{details.title}</h2>
      <p className="mt-4 font-sans text-md sm:text-lg max-w-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">{details.description}</p>
    </div>
  </div>
);


const CategorySelection: React.FC<CategorySelectionProps> = ({ onSelectCategory }) => {
  return (
    <div className="animate-fade-in">
        <h2 className="text-center font-serif text-2xl sm:text-3xl text-brand-accent mb-8 sm:mb-12">Choose Your Path</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            <CategoryCard details={CATEGORY_DETAILS[Category.Sovereignty]} onClick={() => onSelectCategory(Category.Sovereignty)} />
            <CategoryCard details={CATEGORY_DETAILS[Category.Flow]} onClick={() => onSelectCategory(Category.Flow)} />
        </div>
    </div>
  );
};

export default CategorySelection;
