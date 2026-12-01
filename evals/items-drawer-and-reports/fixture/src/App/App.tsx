import { Drawer } from './Drawer/Drawer';
import { ItemList } from './ItemList/ItemList';
import { ReportButton } from './ReportButton/ReportButton';
import { StockBadge } from './StockBadge/StockBadge';
import { Toolbar } from './Toolbar/Toolbar';

export const App = () => (
  <main>
    <Toolbar />
    <StockBadge />
    <ItemList />
    <ReportButton />
    <Drawer />
  </main>
);
