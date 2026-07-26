import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function SEO({ title, description, schemaType, schemaData }) {
  const location = useLocation();
  const canonicalUrl = `https://flowpilot.ai${location.pathname}`;

  useEffect(() => {
    // 1. Update Title
    document.title = title || "FlowPilot AI — B2B SaaS Workflow Automation Platform";

    // 2. Set/Update Meta Tag function
    const setMetaTag = (nameAttr, value, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${nameAttr}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, nameAttr);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };

    // Update Meta Tags
    if (description) {
      setMetaTag('description', description);
      setMetaTag('og:description', description, true);
      setMetaTag('twitter:description', description);
    }
    setMetaTag('og:title', title || "FlowPilot AI", true);
    setMetaTag('twitter:title', title || "FlowPilot AI");
    setMetaTag('og:url', canonicalUrl, true);
    setMetaTag('og:type', 'website', true);
    setMetaTag('twitter:card', 'summary_large_image');

    // 3. Update Canonical Link
    let canonicalElement = document.querySelector('link[rel="canonical"]');
    if (!canonicalElement) {
      canonicalElement = document.createElement('link');
      canonicalElement.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalElement);
    }
    canonicalElement.setAttribute('href', canonicalUrl);

    // 4. Inject JSON-LD Schema
    const scriptId = 'flowpilot-jsonld';
    let scriptElement = document.getElementById(scriptId);
    if (scriptElement) {
      scriptElement.remove();
    }

    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://flowpilot.ai/#organization",
        "name": "FlowPilot AI",
        "url": "https://flowpilot.ai",
        "logo": "https://flowpilot.ai/logo.svg",
        "sameAs": [
          "https://twitter.com/flowpilot_ai",
          "https://linkedin.com/company/flowpilot-ai"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": "https://flowpilot.ai/#software",
        "name": "FlowPilot AI",
        "operatingSystem": "All",
        "applicationCategory": "BusinessApplication",
        "offers": {
          "@type": "Offer",
          "price": "29.00",
          "priceCurrency": "USD"
        }
      }
    ];

    if (schemaType && schemaData) {
      if (schemaType === 'FAQPage') {
        schemas.push({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": schemaData.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.answer
            }
          }))
        });
      } else {
        schemas.push(schemaData);
      }
    }

    scriptElement = document.createElement('script');
    scriptElement.id = scriptId;
    scriptElement.type = 'application/ld+json';
    scriptElement.innerHTML = JSON.stringify(schemas);
    document.head.appendChild(scriptElement);

  }, [title, description, canonicalUrl, schemaType, schemaData]);

  return null;
}
