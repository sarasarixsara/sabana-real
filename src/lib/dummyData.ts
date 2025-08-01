// lib/dummyData.ts
import { Couple } from "../types/Couple";

export const sharedCompanyData = {
  greeting: "Nos casamos!",
  couple_name: "Juan Corredor y Vivian Olivar",

  subtitle1:
    "Dios nos ha concedido el privilegio de conocernos y amarnos, hoy con su bendición queremos unir nuestras vidas para siempre",
  subtitle2: "Los invitamos a acompañarnos en este día tan especial.",
};
const landingData: Record<string, Couple> = {
  "juan-y-vivian": {
    date: "2025-07-19", 
    ceremony_time: "3:15 pm",
    ceremony_location: "Parroquia Maria Reina ",
    ceremony_url: "https://goo.gl/maps/3b1d3f2c4e42",
    reception_time: "5:30 pm",
    reception_location: "Coopemtol Sede Social ",
    reception_url: "https://goo.gl/maps/4b1d3f2c4e43",
    photo1_url: "/photo1.jpeg",
    photo2_url: "/photo2.jpg",
    photo3_url: "/photo3.jpg",
    photo4_url: "/photo4.jpg",
    photo5_url: "/photo5.jpg",
    video_url: "https://www.youtube.com/watch?v=8b1d3f2c4e4",
  },
};
export default landingData;
