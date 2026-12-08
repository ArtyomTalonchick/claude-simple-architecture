import type { FC } from 'react';
import { NoRecipes } from './NoRecipes/NoRecipes';
import { RecipeCard } from './RecipeCard/RecipeCard';
import { SearchFailed } from './SearchFailed/SearchFailed';
import { SearchLoading } from './SearchLoading/SearchLoading';
import { usePresenter, type SearchStatus } from './_logic/usePresenter';

const STATES = {
  loading: SearchLoading,
  failed: SearchFailed,
  empty: NoRecipes,
  ready: null,
} satisfies Record<SearchStatus, FC | null>;

export const RecipeSearch = () => {
  const { status, cards } = usePresenter();
  const State = STATES[status];
  return (
    <section>
      {State && <State />}
      {cards.map((card) => (
        <RecipeCard key={card.id} {...card} />
      ))}
    </section>
  );
};
