import './Card.css';

type CardProps = {
    children?: React.ReactNode;
};

const Card = ({ children }: CardProps) => {
    return <div className="card">{children || <p>No content provided</p>}</div>;
};

export default Card;