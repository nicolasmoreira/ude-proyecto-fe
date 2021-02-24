import axiox from "axios";
import { environment } from "../../environments/environment";

export const crearPartida = () => axiox(environment.API_BASE_URL + "/partida");
