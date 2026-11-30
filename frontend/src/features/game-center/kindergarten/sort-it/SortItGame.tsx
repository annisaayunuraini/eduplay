import React, { useState } from 'react';
import { Instructions } from '../../shared/Instructions';
import { GameFeedback } from '../../shared/GameFeedback';
import { ProgressIndicator } from '../../shared/ProgressIndicator';
import { TurnCallBanner } from '../../session-manager/TurnCallBanner';
import { SortableObject, SortCategory } from './types';

export const SortItGame: React.FC = () => {
  const categories: SortCategory[] = [
    { id: 'fruit', name: 'Buah', colorClass: 'border-emerald-400 bg-emerald-50 text-emerald-950' },
    { id: 'animal', name: 'Hewan', colorClass: 'border-amber-400 bg-amber-50 text-amber-950' },
  ];

  const initialItems: SortableObject[] = [
    { id: '1', name: 'Apel', category: 'fruit', icon: '🍎' },
    { id: '2', name: 'Kucing', category: 'animal', icon: '🐱' },
    { id: '3', name: 'Pisang', category: 'fruit', icon: '🍌' },
  ];

  const [unassignedItems, setUnassignedItems] = useState<SortableObject[]>(initialItems);
  const [basketFruit, setBasketFruit] = useState<SortableObject[]>([]);
  const [basketAnimal, setBasketAnimal] = useState<SortableObject[]>([]);
  const [selectedItem, setSelectedItem] = useState<SortableObject | null>(null);
  const [feedback, setFeedback] = useState<'success' | 'retry' | null>(null);

  const handleSelectItem = (item: SortableObject) => {
    setSelectedItem(item);
  };

  const handleAssignToCategory = (catId: string) => {
    if (!selectedItem) return;

    if (selectedItem.category === catId) {
      if (catId === 'fruit') setBasketFruit((prev) => [...prev, selectedItem]);
      if (catId === 'animal') setBasketAnimal((prev) => [...prev, selectedItem]);

      const remaining = unassignedItems.filter((i) => i.id !== selectedItem.id);
      setUnassignedItems(remaining);
      setSelectedItem(null);

      if (remaining.length === 0) {
        setFeedback('success');
      }
    } else {
      setFeedback('retry');
    }
  };

  const handleReset = () => {
    setUnassignedItems(initialItems);
    setBasketFruit([]);
    setBasketAnimal([]);
    setSelectedItem(null);
    setFeedback(null);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <TurnCallBanner />

      <div className="w-full flex justify-between items-center mb-4 max-w-3xl">
        <Instructions
          title="Kelompokkan Benda"
          instructionText="Pilih benda, lalu sentuh kotak kelompok yang sesuai!"
        />
      </div>

      <div className="mb-6">
        <ProgressIndicator currentLevel={1} totalLevels={3} starsEarned={1} />
      </div>

      {/* Available Items */}
      <div className="flex gap-4 mb-8 min-h-[90px]">
        {unassignedItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleSelectItem(item)}
            className={`w-20 h-20 md:w-24 md:h-24 rounded-3xl border-4 text-4xl flex items-center justify-center kid-shadow active:scale-95 transition-all touch-target-large ${
              selectedItem?.id === item.id
                ? 'bg-amber-300 border-amber-600 scale-105 ring-4 ring-amber-300'
                : 'bg-white border-indigo-200'
            }`}
          >
            {item.icon}
          </button>
        ))}
      </div>

      {/* Destination Baskets / Categories */}
      <div className="grid grid-cols-2 gap-6 w-full max-w-2xl">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => handleAssignToCategory(cat.id)}
            className={`border-4 rounded-3xl p-6 min-h-[180px] flex flex-col items-center justify-between cursor-pointer transition-all active:scale-95 ${cat.colorClass} ${
              selectedItem ? 'ring-2 ring-indigo-400 animate-pulse' : ''
            }`}
          >
            <h4 className="text-xl md:text-2xl font-black">{cat.name}</h4>
            <div className="flex gap-2 flex-wrap justify-center text-3xl">
              {(cat.id === 'fruit' ? basketFruit : basketAnimal).map((item) => (
                <span key={item.id}>{item.icon}</span>
              ))}
            </div>
            <span className="text-xs font-bold text-slate-500">
              Sentuh di sini untuk memasukkan
            </span>
          </div>
        ))}
      </div>

      <GameFeedback
        type={feedback}
        onNext={() => alert('Level berikutnya!')}
        onRetry={handleReset}
      />
    </div>
  );
};
