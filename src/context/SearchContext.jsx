import React, { createContext, useContext, useState, useMemo } from 'react';

const SearchContext = createContext();

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};

// All products data from the database - 50 Health Products
const allProducts = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    price: 45,
    originalPrice: 60,
    discount: 25,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Fast-acting pain relief tablets for headaches, muscle pain, and fever.",
    category: "Pain Relief",
    rating: 4.5,
    reviews: 128,
    stock: 50,
    features: ["Fast-acting relief", "24-hour protection", "Non-drowsy formula", "Suitable for adults and children"]
  },
  {
    id: 2,
    name: "Vitamin D3 1000IU",
    price: 299,
    originalPrice: 399,
    discount: 25,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Essential vitamin for bone health and immune system support.",
    category: "Vitamins",
    rating: 4.7,
    reviews: 89,
    stock: 35,
    features: ["Bone health support", "Immune system boost", "Easy to swallow", "Daily supplement"]
  },
  {
    id: 3,
    name: "Cetirizine 10mg",
    price: 89,
    originalPrice: 120,
    discount: 26,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Effective allergy relief medication for seasonal allergies.",
    category: "Allergy",
    rating: 4.3,
    reviews: 156,
    stock: 42,
    features: ["24-hour relief", "Non-drowsy", "Works on multiple symptoms", "Safe for daily use"]
  },
  {
    id: 4,
    name: "Omega-3 Fish Oil",
    price: 450,
    originalPrice: 550,
    discount: 18,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
    description: "Heart health supplement with essential fatty acids.",
    category: "Heart Health",
    rating: 4.6,
    reviews: 203,
    stock: 28,
    features: ["Heart health support", "Brain function", "Anti-inflammatory", "Pure fish oil"]
  },
  {
    id: 5,
    name: "Probiotics 10 Billion CFU",
    price: 399,
    originalPrice: 499,
    discount: 20,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Gut health supplement for digestive wellness.",
    category: "Digestive Health",
    rating: 4.4,
    reviews: 167,
    stock: 45,
    features: ["Gut health", "Digestive support", "Immune boost", "10 billion CFU"]
  },
  {
    id: 6,
    name: "Calcium + Vitamin D",
    price: 280,
    originalPrice: 350,
    discount: 20,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Bone strength formula with essential minerals.",
    category: "Bone Health",
    rating: 4.5,
    reviews: 134,
    stock: 38,
    features: ["Bone strength", "Calcium absorption", "Vitamin D", "Easy absorption"]
  },
  {
    id: 7,
    name: "Iron + Folic Acid",
    price: 120,
    originalPrice: 150,
    discount: 20,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Energy and blood health supplement.",
    category: "Energy",
    rating: 4.2,
    reviews: 98,
    stock: 52,
    features: ["Energy boost", "Blood health", "Folic acid", "Iron supplement"]
  },
  {
    id: 8,
    name: "Vitamin C 1000mg",
    price: 180,
    originalPrice: 220,
    discount: 18,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Immune system support and antioxidant protection.",
    category: "Immunity",
    rating: 4.6,
    reviews: 145,
    stock: 40,
    features: ["Immune support", "Antioxidant", "Collagen support", "1000mg strength"]
  },
  {
    id: 9,
    name: "Magnesium 400mg",
    price: 220,
    originalPrice: 280,
    discount: 21,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Muscle relaxation and sleep support supplement.",
    category: "Sleep & Relaxation",
    rating: 4.4,
    reviews: 112,
    stock: 33,
    features: ["Muscle relaxation", "Sleep support", "Stress relief", "400mg strength"]
  },
  {
    id: 10,
    name: "B-Complex Vitamins",
    price: 320,
    originalPrice: 400,
    discount: 20,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Complete B-vitamin complex for energy and metabolism.",
    category: "Energy",
    rating: 4.5,
    reviews: 178,
    stock: 29,
    features: ["Energy boost", "Metabolism support", "Complete B-complex", "Stress relief"]
  },
  {
    id: 11,
    name: "Zinc 50mg",
    price: 150,
    originalPrice: 180,
    discount: 17,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Immune system support and wound healing.",
    category: "Immunity",
    rating: 4.3,
    reviews: 95,
    stock: 47,
    features: ["Immune support", "Wound healing", "Skin health", "50mg strength"]
  },
  {
    id: 12,
    name: "CoQ10 100mg",
    price: 550,
    originalPrice: 650,
    discount: 15,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Heart health and energy production support.",
    category: "Heart Health",
    rating: 4.7,
    reviews: 89,
    stock: 25,
    features: ["Heart health", "Energy production", "Antioxidant", "100mg strength"]
  },
  {
    id: 13,
    name: "Melatonin 5mg",
    price: 180,
    originalPrice: 220,
    discount: 18,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Natural sleep aid for better sleep quality.",
    category: "Sleep & Relaxation",
    rating: 4.1,
    reviews: 76,
    stock: 30,
    features: ["Natural sleep aid", "Non-habit forming", "Fast-acting", "Improves sleep quality"]
  },
  {
    id: 14,
    name: "Glucosamine + Chondroitin",
    price: 550,
    originalPrice: 650,
    discount: 15,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
    description: "Joint health supplement for mobility and flexibility.",
    category: "Joint Health",
    rating: 4.3,
    reviews: 92,
    stock: 25,
    features: ["Joint support", "Mobility improvement", "Cartilage health", "Anti-inflammatory"]
  },
  {
    id: 15,
    name: "Biotin 5000mcg",
    price: 220,
    originalPrice: 280,
    discount: 21,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Hair, skin, and nail health supplement.",
    category: "Beauty & Wellness",
    rating: 4.6,
    reviews: 145,
    stock: 40,
    features: ["Hair growth", "Skin health", "Nail strength", "Natural beauty"]
  },
  {
    id: 16,
    name: "Lutein + Zeaxanthin",
    price: 280,
    originalPrice: 350,
    discount: 20,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Eye health supplement for vision protection.",
    category: "Eye Health",
    rating: 4.5,
    reviews: 123,
    stock: 35,
    features: ["Eye health", "Vision protection", "Blue light filter", "Natural carotenoids"]
  },
  {
    id: 17,
    name: "Ashwagandha 500mg",
    price: 250,
    originalPrice: 320,
    discount: 22,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Adaptogenic herb for stress relief and energy.",
    category: "Stress Relief",
    rating: 4.4,
    reviews: 156,
    stock: 42,
    features: ["Stress relief", "Energy boost", "Adaptogenic herb", "Natural supplement"]
  },
  {
    id: 18,
    name: "Turmeric Curcumin",
    price: 320,
    originalPrice: 400,
    discount: 20,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Anti-inflammatory supplement with powerful antioxidants.",
    category: "Anti-inflammatory",
    rating: 4.6,
    reviews: 189,
    stock: 38,
    features: ["Anti-inflammatory", "Antioxidant", "Joint support", "Natural turmeric"]
  },
  {
    id: 19,
    name: "Ginkgo Biloba 120mg",
    price: 290,
    originalPrice: 360,
    discount: 19,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Memory and cognitive function support.",
    category: "Brain Health",
    rating: 4.3,
    reviews: 112,
    stock: 34,
    features: ["Memory support", "Cognitive function", "Blood circulation", "120mg strength"]
  },
  {
    id: 20,
    name: "Saw Palmetto 320mg",
    price: 340,
    originalPrice: 420,
    discount: 19,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Prostate health and urinary support for men.",
    category: "Men's Health",
    rating: 4.4,
    reviews: 89,
    stock: 28,
    features: ["Prostate health", "Urinary support", "Natural extract", "320mg strength"]
  },
  {
    id: 21,
    name: "Cranberry Extract",
    price: 180,
    originalPrice: 220,
    discount: 18,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Urinary tract health support for women.",
    category: "Women's Health",
    rating: 4.5,
    reviews: 134,
    stock: 46,
    features: ["Urinary health", "Antioxidant", "Natural cranberry", "UTI prevention"]
  },
  {
    id: 22,
    name: "Green Tea Extract",
    price: 200,
    originalPrice: 250,
    discount: 20,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Metabolism boost and weight management support.",
    category: "Weight Management",
    rating: 4.4,
    reviews: 167,
    stock: 41,
    features: ["Metabolism boost", "Weight management", "Antioxidant", "Natural green tea"]
  },
  {
    id: 23,
    name: "Milk Thistle Extract",
    price: 240,
    originalPrice: 300,
    discount: 20,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Liver health and detoxification support.",
    category: "Liver Health",
    rating: 4.5,
    reviews: 98,
    stock: 33,
    features: ["Liver health", "Detoxification", "Natural extract", "Silymarin content"]
  },
  {
    id: 24,
    name: "Bacopa Monnieri",
    price: 280,
    originalPrice: 350,
    discount: 20,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Memory enhancement and cognitive support.",
    category: "Brain Health",
    rating: 4.4,
    reviews: 123,
    stock: 37,
    features: ["Memory enhancement", "Cognitive support", "Natural herb", "Bacopa extract"]
  },
  {
    id: 25,
    name: "Ginger Root Extract",
    price: 170,
    originalPrice: 210,
    discount: 19,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Digestive support and nausea relief.",
    category: "Digestive Health",
    rating: 4.4,
    reviews: 123,
    stock: 40,
    features: ["Digestive support", "Nausea relief", "Natural ginger", "Anti-inflammatory"]
  },
  {
    id: 26,
    name: "Echinacea Extract",
    price: 190,
    originalPrice: 240,
    discount: 21,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Immune system support and cold prevention.",
    category: "Immunity",
    rating: 4.6,
    reviews: 178,
    stock: 35,
    features: ["Immune support", "Cold prevention", "Natural echinacea", "Seasonal support"]
  },
  {
    id: 27,
    name: "St. John's Wort",
    price: 220,
    originalPrice: 280,
    discount: 21,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Mood support and emotional wellness.",
    category: "Mental Health",
    rating: 4.3,
    reviews: 95,
    stock: 32,
    features: ["Mood support", "Emotional wellness", "Natural herb", "Stress relief"]
  },
  {
    id: 28,
    name: "Valerian Root",
    price: 200,
    originalPrice: 250,
    discount: 20,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Natural sleep aid and relaxation support.",
    category: "Sleep & Relaxation",
    rating: 4.2,
    reviews: 87,
    stock: 39,
    features: ["Sleep aid", "Relaxation", "Natural herb", "Non-habit forming"]
  },
  {
    id: 29,
    name: "Rhodiola Rosea",
    price: 260,
    originalPrice: 330,
    discount: 21,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Adaptogenic herb for stress and fatigue.",
    category: "Stress Relief",
    rating: 4.5,
    reviews: 134,
    stock: 31,
    features: ["Stress relief", "Fatigue reduction", "Adaptogenic herb", "Natural supplement"]
  },
  {
    id: 30,
    name: "Chamomile Extract",
    price: 150,
    originalPrice: 190,
    discount: 21,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Calming herb for relaxation and sleep.",
    category: "Sleep & Relaxation",
    rating: 4.4,
    reviews: 156,
    stock: 44,
    features: ["Calming effect", "Sleep support", "Natural chamomile", "Gentle herb"]
  },
  {
    id: 31,
    name: "Peppermint Oil",
    price: 180,
    originalPrice: 230,
    discount: 22,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Digestive support and nausea relief.",
    category: "Digestive Health",
    rating: 4.3,
    reviews: 112,
    stock: 36,
    features: ["Digestive support", "Nausea relief", "Natural peppermint", "Essential oil"]
  },
  {
    id: 32,
    name: "Lavender Oil",
    price: 160,
    originalPrice: 200,
    discount: 20,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Calming essential oil for stress relief.",
    category: "Stress Relief",
    rating: 4.5,
    reviews: 145,
    stock: 48,
    features: ["Stress relief", "Calming effect", "Natural lavender", "Essential oil"]
  },
  {
    id: 33,
    name: "Tea Tree Oil",
    price: 140,
    originalPrice: 180,
    discount: 22,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Natural antiseptic and skin care.",
    category: "Skin Health",
    rating: 4.4,
    reviews: 123,
    stock: 42,
    features: ["Antiseptic", "Skin care", "Natural tea tree", "Essential oil"]
  },
  {
    id: 34,
    name: "Aloe Vera Gel",
    price: 120,
    originalPrice: 150,
    discount: 20,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Natural skin soothing and healing.",
    category: "Skin Health",
    rating: 4.6,
    reviews: 189,
    stock: 55,
    features: ["Skin soothing", "Natural healing", "Pure aloe vera", "Gentle care"]
  },
  {
    id: 35,
    name: "Collagen Peptides",
    price: 450,
    originalPrice: 550,
    discount: 18,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
    description: "Skin, hair, and joint health support.",
    category: "Beauty & Wellness",
    rating: 4.7,
    reviews: 234,
    stock: 28,
    features: ["Skin health", "Hair strength", "Joint support", "Collagen peptides"]
  },
  {
    id: 36,
    name: "Hyaluronic Acid",
    price: 380,
    originalPrice: 480,
    discount: 21,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Skin hydration and anti-aging support.",
    category: "Anti-aging",
    rating: 4.5,
    reviews: 167,
    stock: 33,
    features: ["Skin hydration", "Anti-aging", "Natural acid", "Moisture retention"]
  },
  {
    id: 37,
    name: "5-HTP",
    price: 260,
    originalPrice: 330,
    discount: 21,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
    description: "Mood support and serotonin production.",
    category: "Mental Health",
    rating: 4.4,
    reviews: 112,
    stock: 36,
    features: ["Mood support", "Serotonin production", "Sleep aid", "Natural amino acid"]
  },
  {
    id: 38,
    name: "L-Theanine",
    price: 180,
    originalPrice: 230,
    discount: 22,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Stress relief and relaxation support.",
    category: "Stress Relief",
    rating: 4.5,
    reviews: 145,
    stock: 44,
    features: ["Stress relief", "Relaxation", "Focus support", "Natural amino acid"]
  },
  {
    id: 39,
    name: "Creatine Monohydrate",
    price: 280,
    originalPrice: 350,
    discount: 20,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
    description: "Muscle strength and performance support.",
    category: "Sports Nutrition",
    rating: 4.6,
    reviews: 189,
    stock: 27,
    features: ["Muscle strength", "Performance", "Energy support", "Pure creatine"]
  },
  {
    id: 40,
    name: "Whey Protein Isolate",
    price: 1200,
    originalPrice: 1500,
    discount: 20,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
    description: "High-quality protein for muscle building and recovery.",
    category: "Sports Nutrition",
    rating: 4.8,
    reviews: 312,
    stock: 22,
    features: ["Muscle building", "Protein source", "Fast absorption", "Low lactose"]
  },
  {
    id: 41,
    name: "BCAA Amino Acids",
    price: 280,
    originalPrice: 350,
    discount: 20,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
    description: "Essential amino acids for muscle preservation and recovery.",
    category: "Sports Nutrition",
    rating: 4.5,
    reviews: 223,
    stock: 35,
    features: ["Muscle preservation", "Recovery support", "Essential amino acids", "Workout supplement"]
  },
  {
    id: 42,
    name: "Pre-Workout Formula",
    price: 450,
    originalPrice: 580,
    discount: 22,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
    description: "Energy and focus formula for intense workouts.",
    category: "Sports Nutrition",
    rating: 4.6,
    reviews: 189,
    stock: 20,
    features: ["Energy boost", "Focus enhancement", "Performance", "Pre-workout"]
  },
  {
    id: 43,
    name: "Collagen Peptides",
    price: 380,
    originalPrice: 480,
    discount: 21,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
    description: "Protein supplement for skin, hair, and joint health.",
    category: "Beauty & Wellness",
    rating: 4.5,
    reviews: 234,
    stock: 30,
    features: ["Skin health", "Hair strength", "Joint support", "Daily supplement"]
  },
  {
    id: 44,
    name: "Biotin 10000mcg",
    price: 120,
    originalPrice: 150,
    discount: 20,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "High-potency biotin for hair and nail health.",
    category: "Beauty & Wellness",
    rating: 4.4,
    reviews: 189,
    stock: 45,
    features: ["Hair health", "Nail strength", "High potency", "Daily supplement"]
  },
  {
    id: 45,
    name: "Hyaluronic Acid",
    price: 280,
    originalPrice: 350,
    discount: 20,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Skin hydration and anti-aging supplement.",
    category: "Beauty & Wellness",
    rating: 4.6,
    reviews: 167,
    stock: 28,
    features: ["Skin hydration", "Anti-aging", "Collagen support", "Daily supplement"]
  },
  {
    id: 46,
    name: "Resveratrol 500mg",
    price: 320,
    originalPrice: 400,
    discount: 20,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Antioxidant compound for anti-aging and health.",
    category: "Beauty & Wellness",
    rating: 4.5,
    reviews: 145,
    stock: 25,
    features: ["Antioxidant", "Anti-aging", "Health support", "Daily supplement"]
  },
  {
    id: 47,
    name: "Green Tea Extract",
    price: 180,
    originalPrice: 220,
    discount: 18,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Natural antioxidant and metabolism booster.",
    category: "Weight Management",
    rating: 4.4,
    reviews: 223,
    stock: 40,
    features: ["Antioxidant", "Metabolism boost", "Natural supplement", "Daily use"]
  },
  {
    id: 48,
    name: "Garcinia Cambogia",
    price: 220,
    originalPrice: 280,
    discount: 21,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Natural weight management supplement.",
    category: "Weight Management",
    rating: 4.3,
    reviews: 167,
    stock: 30,
    features: ["Weight management", "Appetite control", "Natural formula", "Daily supplement"]
  },
  {
    id: 49,
    name: "CLA 1000mg",
    price: 280,
    originalPrice: 350,
    discount: 20,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
    description: "Conjugated linoleic acid for body composition.",
    category: "Weight Management",
    rating: 4.5,
    reviews: 189,
    stock: 25,
    features: ["Body composition", "Fat metabolism", "Muscle support", "Daily supplement"]
  },
  {
    id: 50,
    name: "Fiber Supplement",
    price: 150,
    originalPrice: 180,
    discount: 17,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
    description: "Soluble fiber for digestive health and satiety.",
    category: "Weight Management",
    rating: 4.4,
    reviews: 134,
    stock: 35,
    features: ["Digestive health", "Satiety support", "Soluble fiber", "Daily supplement"]
  }
];

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Real-time search results using useMemo for performance
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase().trim();
    
    return allProducts.filter(product => {
      // Search in name, description, category, and features
      const nameMatch = product.name.toLowerCase().includes(query);
      const descriptionMatch = product.description.toLowerCase().includes(query);
      const categoryMatch = product.category.toLowerCase().includes(query);
      const featuresMatch = product.features.some(feature => 
        feature.toLowerCase().includes(query)
      );
      
      return nameMatch || descriptionMatch || categoryMatch || featuresMatch;
    });
  }, [searchQuery]);

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  const value = {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearchOpen,
    setIsSearchOpen,
    clearSearch,
    allProducts
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};
