import { DraftNote } from './DraftNote/DraftNote';
import { PhotoFrame } from './PhotoFrame/PhotoFrame';
import { TitleField } from './TitleField/TitleField';
import { UserBadge } from './UserBadge/UserBadge';

export const App = () => (
  <main>
    <DraftNote />
    <UserBadge name="Ann" role="Editor" />
    <TitleField />
    <PhotoFrame src="/photo.png" />
  </main>
);
