import axiox from "axios";
import { environment } from "../../environments/environment";

export const crearUObtenerPartida = (color: string) => axiox(environment.API_BASE_URL + "/partida?color=" + color);

export const joinPartida = () => axiox(environment.API_BASE_URL + "/join-partida");

export const listadoPartidas = () => axiox(environment.API_BASE_URL + "/partidas");

export const cargarPartida = (codigo: number) => axiox(environment.API_BASE_URL + "/cargar-partida?codigo=" + codigo);

export const salvarPartida = (nombrePartida: string) =>
    axiox(environment.API_BASE_URL + "/salvar-partida?nombrePartida=" + nombrePartida);
