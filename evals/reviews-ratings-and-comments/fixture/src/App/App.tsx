import { CommentBox } from './CommentBox/CommentBox';
import { RatingBadge } from './RatingBadge/RatingBadge';
import { RatingPanel } from './RatingPanel/RatingPanel';
import { ReviewForm } from './ReviewForm/ReviewForm';

const PRODUCT_ID = 'lamp-42';

export const App = () => (
  <main>
    <RatingBadge productId={PRODUCT_ID} />
    <RatingPanel productId={PRODUCT_ID} />
    <ReviewForm productId={PRODUCT_ID} />
    <CommentBox productId={PRODUCT_ID} />
  </main>
);
