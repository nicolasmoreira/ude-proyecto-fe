import axiox from "axios";
import { environment } from "../../environments/environment";

export class RestClient {
    public crearPartida = () => axiox(environment.API_BASE_URL + "/join");
}
