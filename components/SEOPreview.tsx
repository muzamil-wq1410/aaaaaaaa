
import React from 'react';
import { SEOData } from '../types';

interface SEOPreviewProps {
  seo: SEOData;
}

const SEOPreview: React.FC<SEOPreviewProps> = ({ seo }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Google Search Preview</h3>
      <div className="max-w-xl">
        <div className="text-xs text-slate-500 mb-1">https://articly.ai › {seo.slug}</div>
        <div className="text-xl text-blue-700 hover:underline cursor-pointer font-medium mb-1 truncate">
          {seo.title}
        </div>
        <div className="text-sm text-slate-600 line-clamp-2">
          {seo.metaDescription}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {seo.keywords.map((kw, i) => (
          <span key={i} className="px-2 py-1 bg-slate-100 text-slate-500 text-xs rounded border border-slate-200">
            #{kw}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SEOPreview;
