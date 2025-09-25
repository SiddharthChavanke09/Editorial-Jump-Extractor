import React from 'react';
import { BarChart3, Hash, Type } from 'lucide-react';

interface StatsProps {
  text: string;
}

export const Stats: React.FC<StatsProps> = ({ text }) => {
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const paragraphCount = text.trim() ? text.split('\n\n').filter(p => p.trim().length > 10).length : 0;
  const sentenceCount = text.trim() ? text.split(/[.!?]+/).filter(s => s.trim().length > 0).length : 0;

  const StatItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: number;
    color: string;
  }> = ({ icon, label, value, color }) => (
    <div className={`bg-white rounded-lg p-4 border-l-4 ${color} shadow-sm`}>
      <div className="flex items-center space-x-3">
        <div className="text-gray-600">{icon}</div>
        <div>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          <p className="text-sm text-gray-600">{label}</p>
        </div>
      </div>
    </div>
  );

  if (!text.trim()) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <StatItem
        icon={<Type className="w-5 h-5" />}
        label="Words"
        value={wordCount}
        color="border-blue-500"
      />
      <StatItem
        icon={<Hash className="w-5 h-5" />}
        label="Paragraphs"
        value={paragraphCount}
        color="border-green-500"
      />
      <StatItem
        icon={<BarChart3 className="w-5 h-5" />}
        label="Sentences"
        value={sentenceCount}
        color="border-purple-500"
      />
    </div>
  );
};