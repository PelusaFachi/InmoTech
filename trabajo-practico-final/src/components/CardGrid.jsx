import { Link } from "react-router-dom";
import Card from "./Card";
import "./Card.css";

export default function CardGrid({ items, renderItem, getTitle, getLink }) {
  return (
    <div className="cards-container">
      {items.map((item) => {
        const card = (
          <Card key={item.id} title={getTitle?.(item)}>
            {renderItem(item)}
          </Card>
        );

        // Sin getLink, la tarjeta no es clickeable
        if (!getLink) return card;

        return (
          <Link key={item.id} to={getLink(item)} className="card-link">
            {card}
          </Link>
        );
      })}
    </div>
  );
}