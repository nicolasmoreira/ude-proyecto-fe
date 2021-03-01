import axiox from "axios";
import { environment } from "../../environments/environment";

export const crearUObtenerPartida = (color: string) => axiox(environment.API_BASE_URL + "/partida?color=" + color);

export const joinPartida = () => axiox(environment.API_BASE_URL + "/join-partida");
