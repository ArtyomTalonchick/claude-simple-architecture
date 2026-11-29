import { ArticleList } from './ArticleList/ArticleList';
import { Newsletter } from './Newsletter/Newsletter';
import { SignOutButton } from './SignOutButton/SignOutButton';
import { TopicTabs } from './TopicTabs/TopicTabs';

export const App = () => (
  <main>
    <TopicTabs />
    <ArticleList />
    <Newsletter />
    <SignOutButton />
  </main>
);
