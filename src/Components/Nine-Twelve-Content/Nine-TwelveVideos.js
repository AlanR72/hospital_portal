import React, { useState } from "react";

// ---- Import thumbnails and styles as needed ---- // 
import peppapigThumbnail from "../../assets/images/2-4-videos-images/peppapigThumbnail.png"; 
import blueyThumbnail from "../../assets/images/2-4-videos-images/blueyThumbnail.png"; 
import blippiThumbnail from "../../assets/images/2-4-videos-images/blippiThumbnail.png"; 
import cocomelonThumbnail from "../../assets/images/2-4-videos-images/cocomelonThumbnail.png"; 
import sesamestreetThumbnail from "../../assets/images/2-4-videos-images/sesamestreetThumbnail.png"; 
import babysharkThumbnail from "../../assets/images/2-4-videos-images/babysharkThumbnail.png";
import msRachelThumbnail from "../../assets/images/2-4-videos-images/msrachel.png";

import cbbc from "../../assets/images/games-images/cbbc.png";
import cartoonNetwork from "../../assets/images/9-12-video-img/cartoonNetwork.png"
import gameTheory from "../../assets/images/9-12-video-img/gametheory.png"
import Kurzgesagt from "../../assets/images/9-12-video-img/Kurzgesagt.png"
import MrBeast from "../../assets/images/9-12-video-img/mrbeast.png"
import SciShow from "../../assets/images/9-12-video-img/scishow.png"
import TEDEd from "../../assets/images/9-12-video-img/teded.png"
import Vsauce from "../../assets/images/9-12-video-img/vsauce.png"

//--- Import CSS ---// 

import '../../assets/Styles/Three-FourVideos.css'; 

const videos = [ 

{ 

title: "Cartoon Network", 

image: cartoonNetwork, 

link: "https://www.youtube.com/@cartoonnetworkuk" 

}, 

{ 

title: "Kurzgesagt – In a Nutshell", 

image: Kurzgesagt, 

link: "https://www.youtube.com/@kurzgesagt" 

}, 

{ 

title: "Game Theory", 

image: gameTheory, 

link: "https://www.youtube.com/@GameTheory" 

}, 

{ 

title: "TED-Ed", 

image: TEDEd, 

link: "https://www.youtube.com/@TEDEd" 

}, 

{ 

title: "SciShow", 

image: SciShow, 

link: "https://www.youtube.com/@SciShow" 

}, 

{ 

title: "Vsauce", 

image: Vsauce, 

link: "https://www.youtube.com/@Vsauce" 

}, 

{ 

title: "MrBeast", 

image: MrBeast, 

link: "https://www.youtube.com/@MrBeast" 

}, 

{ 

title: "CBBC BBC", 

image: cbbc, 

link: "https://www.youtube.com/@cbbc" 

} 

]; 

// --- Define the component --- 

const NineTwelveVideos = () => { 

return ( 

// Use a specific parent class for this page 

<div className="videos-page"> 

<h1>Videos for Kids 📺</h1> 

 

{/* The grid that will display the video cards */} 

<div className="videos-grid"> 

 

{/* Use .map() to create a card for each video in our array */} 

{videos.map((video, index) => ( 

 

// Each card is a link that opens in a new tab 

<a 

key={index} // A unique 'key' is necessary in React for lists 

href={video.link} 

target="_blank" // Opens the link in a new tab 

rel="noopener noreferrer" // A security best practice for target="_blank" 

className="video-card" 

> 

{/* The video's thumbnail image */} 

<img src={video.image} alt={video.title} /> 

 

{/* The video's title */} 

<h2>{video.title}</h2> 

</a> 

))} 

 

</div> 

</div> 

); 

}; 

 

export default NineTwelveVideos; 