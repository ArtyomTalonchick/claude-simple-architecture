import { useEffect, useState } from 'react';
import { loadStarShares } from './_tasks/loadStarShares';

type Row = { stars: number; share: number };

export const usePresenter = (productId: string) => {
  const [rows, setRows] = useState<Row[]>([]);
  useEffect(() => {
    loadStarShares(productId).then(setRows);
  }, [productId]);
  return {
    rows: rows.map((row) => ({ key: String(row.stars), label: `${row.stars}★`, percent: `${Math.round(row.share * 100)}%` })),
  };
};
