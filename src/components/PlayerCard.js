import React from "react";
import { Button, Card } from "react-bootstrap";
import ReactStars from "react-stars";

const PlayerCard = ({players}) => {
    const imgPlayerStyle={
        width:"18rem",
        height:"500px",
        objectFit:"cover"
    }
  return (
    <div>
      <Card style={{width:"18rem"}}>
        <Card.Img style={imgPlayerStyle} variant="top" src={players.imageUrl} />
        <Card.Body>
          <Card.Title>{players.name}</Card.Title>
          <Card.Text>player-number:{players.playerNumber}</Card.Text>
          <Card.Text>Pace:{players.pace}</Card.Text>
          <Card.Text>attack:{players.attack}</Card.Text>
          <Card.Text>{players.rate}</Card.Text>
          <ReactStars count={5} size={24} color2={"#ffd700"} value={players.rate} />
          <Button variant="outline-primary">Buy</Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default PlayerCard;
