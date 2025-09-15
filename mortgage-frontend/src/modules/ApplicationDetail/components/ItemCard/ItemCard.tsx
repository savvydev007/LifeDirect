import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

interface ItemCardProps {
  children: React.ReactNode;
  onClick?: () => void;
}
const ItemCard: React.FC<ItemCardProps> = ({ children, onClick }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: "pointer",
        "&:hover": {
          background: "#f5f5f5",
        },
      }}
    >
      <CardContent>{children}</CardContent>
    </Card>
  );
};

export default ItemCard;
