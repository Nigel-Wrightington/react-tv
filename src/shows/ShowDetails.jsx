import { useState } from "react";
import "./shows.css";
import EpisodeList from "../episodes/EpisodeList";
import EpisodeDetails from "../episodes/EpisodeDetails";

/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  //now we need an if statement and return for if they havent selected an episode
  if (!show) {
    return (
      <p className="promptShow">Please Select a show to see the details</p>
    );
  }
  return (
    <div className="show-details">
      <h1>{show.name}</h1>
      <EpisodeList
        name={show.name}
        episodes={show.episodes}
        selectedEpisode={selectedEpisode}
        setSelectedEpisode={setSelectedEpisode}
      />

      <EpisodeDetails episode={selectedEpisode}></EpisodeDetails>
    </div>
  ); //check asbove code if doesnt render
}
