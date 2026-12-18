// frontend/src/components/ui/PagePlaceholder.tsx
import React from 'react';

interface Props {
  title: string;
}

const PagePlaceholder: React.FC<Props> = ({ title }) => (
  <div className="text-center py-20">
    <h2 className="text-2xl font-bold">{title}</h2>
    <p className="text-gray-500 mt-2">Coming soon...</p>
  </div>
);

export default PagePlaceholder;