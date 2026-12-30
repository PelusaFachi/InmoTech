import { Link } from "react-router-dom";
import Card from "./Card";
import "./Card.css";

export default function CardGrid({ items, renderItem, getTitle, getLink, renderActions }) {
  return (
    <div className="cards-container">
      {items.map((item) => {
        const card = <Card title={getTitle?.(item)}>{renderItem(item)}</Card>;
        return (
          <div key={item.id} className="card-wrap">
            {getLink ? <Link to={getLink(item)} className="card-link">{card}</Link> : card}
            {renderActions?.(item)}
          </div>
        );
      })}
    </div>
  );
}