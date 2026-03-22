import React from 'react';
import { YogaSession } from '../types';
import { ItemCard } from './ItemCard';

interface Props { items: YogaSession[]; }

export const ItemList: React.FC<Props> = ({ items }) => (
  <div className="item-list-grid">
    {items.map((session) => (
      <ItemCard key={session.id} item={session} />
    ))}
  </div>
);