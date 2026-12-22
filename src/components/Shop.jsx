import React from 'react';
import { Coins, Check, ShoppingBag } from 'lucide-react';
import Avatar from './Avatar.jsx';

export const SHOP_ITEMS = [
  { id: 'none', name: 'Без аксесуару', price: 0, type: 'accessory' },
  { id: 'glasses', name: 'Класичні окуляри', price: 15, type: 'accessory' },
  { id: 'headphones', name: 'Геймерські навушники', price: 30, type: 'accessory' },
  { id: 'cap', name: 'Стильна кепка', price: 45, type: 'accessory' },
  { id: 'crown', name: 'Корона Профі', price: 80, type: 'accessory' },
];

export default function Shop({ student, onUpdateStudent }) {
  const owned = student.ownedItems || ['none', 'glasses', 'headphones'];

  const handleBuyOrEquip = (item) => {
    const isOwned = owned.includes(item.id);
    if (isOwned) {
      onUpdateStudent({
        ...student,
        avatar: { ...student.avatar, accessory: item.id },
      });
      return;
    }
    if (student.coins < item.price) return;
    onUpdateStudent({
      ...student,
      coins: student.coins - item.price,
      ownedItems: [...owned, item.id],
      avatar: { ...student.avatar, accessory: item.id },
    });
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="font-bold text-base">Магазин аксесуарів</h3>
        </div>
        <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-sm font-bold">
          <Coins className="w-4 h-4" /> {student.coins}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {SHOP_ITEMS.map((item) => {
          const isOwned = owned.includes(item.id);
          const isEquipped = student.avatar?.accessory === item.id;
          const canAfford = student.coins >= item.price;

          return (
            <div
              key={item.id}
              className={`p-3 rounded-2xl border flex flex-col items-center gap-2 text-center transition ${
                isEquipped
                  ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <Avatar config={{ ...student.avatar, accessory: item.id }} size={56} />
              <p className="text-xs font-semibold leading-tight">{item.name}</p>
              <button
                onClick={() => handleBuyOrEquip(item)}
                disabled={!isOwned && !canAfford}
                className={`w-full py-1.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition ${
                  isEquipped
                    ? 'bg-emerald-600 text-white'
                    : isOwned
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : canAfford
                    ? 'bg-amber-500 hover:bg-amber-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                }`}
              >
                {isEquipped ? (
                  <><Check className="w-3.5 h-3.5" /> Надіто</>
                ) : isOwned ? (
                  'Одягнути'
                ) : (
                  <>{item.price} <Coins className="w-3 h-3" /></>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}