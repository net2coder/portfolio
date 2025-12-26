import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: string;
  url?: string;
  noindex?: boolean;
}

const SEO = ({
  title = 'Alok Kumar | Full Stack Developer & Software Engineer | net2coder',
  description = 'Portfolio of Alok Kumar, a full stack developer and software engineer specializing in React, TypeScript, Node.js, and modern web technologies. View projects, experience, and get in touch.',
  keywords = 'Alok Kumar, net2coder, full stack developer, software engineer, React developer, TypeScript, Node.js, web developer, portfolio',
  image = 'https://www.net2coder.in/og-image.jpg',
  type = 'website',
  url,
  noindex = false,
}: SEOProps) => {
  const location = useLocation();
  const currentUrl = url || `https://www.net2coder.in${location.pathname}`;

  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    // Primary meta tags
    updateMetaTag('title', title);
    updateMetaTag('description', description);
    if (keywords) {
      updateMetaTag('keywords', keywords);
    }
    updateMetaTag('robots', noindex ? 'noindex, nofollow' : 'index, follow');

    // Open Graph tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', image, true);
    updateMetaTag('og:url', currentUrl, true);
    updateMetaTag('og:type', type, true);

    // Twitter Card tags
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', image);
    updateMetaTag('twitter:url', currentUrl);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    // Update structured data for current page
    const updateStructuredData = () => {
      // Remove existing page-specific structured data
      const existingScript = document.querySelector('script[data-seo="page"]');
      if (existingScript) {
        existingScript.remove();
      }

      // Add WebPage structured data
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo', 'page');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description: description,
        url: currentUrl,
        inLanguage: 'en-US',
        isPartOf: {
          '@type': 'WebSite',
          name: 'net2coder - Alok Kumar Portfolio',
          url: 'https://www.net2coder.in',
        },
      });
      document.head.appendChild(script);
    };

    updateStructuredData();
  }, [title, description, keywords, image, type, currentUrl, noindex]);

  return null;
};

export default SEO;

