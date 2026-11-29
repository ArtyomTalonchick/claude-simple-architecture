import { ArticleList } from './ArticleList/ArticleList';
import { Pager } from './Pager/Pager';
import { SignOutButton } from './SignOutButton/SignOutButton';

export const App = () => (
  <main>
    <ArticleList />
    <Pager />
    <SignOutButton />
  </main>
);
