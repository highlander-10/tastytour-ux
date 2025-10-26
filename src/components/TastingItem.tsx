import type { Tasting } from '../data/tastings';
import type { Theme } from '../themes';

interface TastingItemProps {
  tasting: Tasting;
  currentTheme: Theme;
}

const TastingItem = ({ tasting, currentTheme }: TastingItemProps) => {
  const cardStyle = {
    border: `1px solid ${currentTheme.primaryColor}`,
  };

  const cardHeaderStyle = {
    backgroundColor: currentTheme.primaryColor,
    color: 'white',
  };

  return (
    <div className="card mb-3" style={cardStyle}>
      <div className="card-header" style={cardHeaderStyle}>
        <h5 className="card-title mb-0">{tasting.name}</h5>
      </div>
      <div className="card-body">
        <h6 className="card-subtitle mb-2 text-muted">{tasting.category}</h6>
        <p className="card-text">{tasting.description}</p>
        <p className="card-text">Rating: {tasting.rating} / 5</p>
      </div>
    </div>
  );
};

export default TastingItem;
