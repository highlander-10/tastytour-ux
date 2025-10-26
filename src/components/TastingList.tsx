import type { Tasting } from '../data/tastings';
import type { Theme } from '../themes';
import TastingItem from './TastingItem';

interface TastingListProps {
  tastings: Tasting[];
  currentTheme: Theme;
}

const TastingList = ({ tastings, currentTheme }: TastingListProps) => {
  return (
    <div>
      {tastings.map((tasting) => (
        <TastingItem key={tasting.id} tasting={tasting} currentTheme={currentTheme} />
      ))}
    </div>
  );
};

export default TastingList;
