import React, { createContext, useContext, useEffect, useRef, useState } from "react";

const PagesContext = createContext();

const pages = [
  "home",
  "about",
  "services",
  "products",
  "portfolio",
  "careers",
  "blog",
  "testimonials",
  "contact",
];

export function PagesProvider({ children }) {
  const [currentPage, setCurrentPage] = useState("home");
  const sectionRefs = useRef({});

  // Initialize refs for each page
  pages.forEach((page) => {
    if (!sectionRefs.current[page]) {
      sectionRefs.current[page] = React.createRef();
    }
  });

  // Set up intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const intersectingEntries = entries.filter((entry) => entry.isIntersecting);
        if (intersectingEntries.length > 0) {
          const closestEntry = intersectingEntries.reduce((prev, curr) =>
            Math.abs(curr.boundingClientRect.top) < Math.abs(prev.boundingClientRect.top)
              ? curr
              : prev
          );
          setCurrentPage(closestEntry.target.id);
        }
      },
      {
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0,
      }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      Object.values(sectionRefs.current).forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []);

  return (
    <PagesContext.Provider value={{ pages, currentPage, sectionRefs }}>
      {children}
    </PagesContext.Provider>
  );
}

// Hook for consuming the context
export function usePages() {
  return useContext(PagesContext);
}
