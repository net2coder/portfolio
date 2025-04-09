
import { useState, useEffect, useMemo } from 'react';
import { Project } from '@/models/Project';

interface UseProjectFilterProps {
  projects: Project[];
  initialCategory?: string;
  initialSearchTerm?: string;
  initialShowFeatured?: boolean;
}

export function useProjectFilter({
  projects,
  initialCategory = 'all',
  initialSearchTerm = '',
  initialShowFeatured = false
}: UseProjectFilterProps) {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(initialShowFeatured);
  
  // Get unique categories from projects
  const categories = useMemo(() => {
    const allCategories = ['all', ...Array.from(new Set(projects.map(project => project.category)))];
    return allCategories;
  }, [projects]);
  
  // Filter projects based on search term, category, and featured status
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      // Search filter
      const matchesSearch = searchTerm === '' || (
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (project.technologies && project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))) ||
        (project.tags && project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
      );
      
      // Category filter
      const matchesCategory = categoryFilter === 'all' || project.category === categoryFilter;
      
      // Featured filter
      const matchesFeatured = !showFeaturedOnly || project.featured;
      
      return matchesSearch && matchesCategory && matchesFeatured;
    });
  }, [projects, searchTerm, categoryFilter, showFeaturedOnly]);
  
  return {
    searchTerm,
    setSearchTerm,
    categoryFilter,
    setCategoryFilter,
    showFeaturedOnly,
    setShowFeaturedOnly,
    filteredProjects,
    categories,
  };
}
