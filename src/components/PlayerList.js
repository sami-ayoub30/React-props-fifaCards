import React from "react";
import PlayerCard from "./PlayerCard";
import { playerList } from "../players";


const PlayerList = () => {
  return <div className="container d-flex justify-content-center gap-4 py-4">
    {
        playerList.map((players) => (
            <PlayerCard players={players} key={playerList.id}/>
        ))
    }
  </div>;
};

export default PlayerList;
