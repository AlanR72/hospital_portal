import React, { useState } from "react";
import '../../assets/Styles/GamesPage.css';
import GamesLogo from '../../assets/images/snakesandladderslogo.png'
import coolmathgames from '../../assets/images/games-images/coolmathsgames.png';
import mathplayground from '../../assets/images/games-images/mathplayground.png';
import pbskids from '../../assets/images/games-images/pbskids.png';
import funbrain from '../../assets/images/games-images/funbrain.png';
import freezeria from '../../assets/images/games-images/freezeria.png';
import chess from '../../assets/images/games-images/chess.png';
import cookie from '../../assets/images/games-images/cookie.png';
import jelly from '../../assets/images/games-images/jellytruck.png';
import moto from '../../assets/images/games-images/moto.png';
import run3 from '../../assets/images/games-images/run.png';
import cbbc from '../../assets/images/games-images/cbbc.png';

const games = [
  {
    title: "Cool Math Game",
    image: coolmathgames,
    link: "https://www.coolmathgames.com/"
  },
  {
    title: "CBBC BBC",
    image: cbbc,
    link: "https://www.bbc.co.uk/cbbc/games"
  },
  {
    title: "PBS Kids Games",
    image: pbskids,
    link: "https://pbskids.org/games/"
  },
  {
    title: "Funbrain Games",
    image: funbrain,
    link: "https://www.funbrain.com/games"
  },
  {
    title: "Papa's Freezeria",
    image: freezeria,
    link: "https://www.coolmathgames.com/0-papas-freezeria"
  },
  {
    title: "Chess",
    image: chess,
    link: "https://www.coolmathgames.com/0-chess"
  },
  {
    title: "Cookie Clicker",
    image: cookie,
    link: "https://www.coolmathgames.com/0-cookie-clicker"
  },
  {
    title: "Moto X3M",
    image: moto,
    link: "https://www.coolmathgames.com/0-moto-x3m"
  }

];

const GamesPage = () => {
  return (
    <div className="games-page">
      <h1>Fun Games Websites 🎮</h1>
      <div className="games-grid">
        {/* First 4 games */}
        {games.slice(0, 4).map((game, index) => (
          <a
            key={index}
            href={game.link}
            target="_blank"
            rel="noopener noreferrer"
            className="game-card"
          >
            <img src={game.image} alt={game.title} />
            <h2>{game.title}</h2>
          </a>
        ))}

        {/* Insert heading here */}
        <h2 className="recommended-heading">Recommended Games 🕹️</h2>

        {/* Remaining games */}
        {games.slice(4).map((game, index) => (
          <a
            key={index + 4}
            href={game.link}
            target="_blank"
            rel="noopener noreferrer"
            className="game-card"
          >
            <img src={game.image} alt={game.title} />
            <h2>{game.title}</h2>
          </a>
        ))}
      </div>
    </div>
  );
};

export default GamesPage;


