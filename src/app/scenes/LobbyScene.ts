import { CST } from "../../CST";
import { GAME_EVENTS } from "../../app/common/events";
import * as WebSocketClient from "../services/web-socket-client";
import * as RestClient from "../services/rest-client";

export class LobbyScene extends Phaser.Scene {
    protected idJugador: integer;
    protected color: string;
    protected desdeCrear: boolean;
    protected partida: any;

    constructor() {
        super({
            key: CST.SCENES.LobbyScene,
        });
    }

    async init(data: any) {
        this.idJugador = data.idJugador;
        this.color = data.color;
        this.desdeCrear = data.desdeCrear;
        if (this.desdeCrear) {
            this.partida = await RestClient.crearUObtenerPartida(this.color);
        } else {
            this.partida = await RestClient.joinPartida();
        }
    }

    async create() {
        this.add.image(this.game.renderer.width / 2, this.game.renderer.height * 0.2, CST.IMAGENES.TITULO_LOBBY);
        /* let playButton = this.add
            .image(this.game.renderer.width / 2, this.renderer.height / 2 - 200, CST.IMAGENES.PLAY)
            .setDepth(1);
        playButton.setInteractive();
        playButton.on("pointerup", () => {
            this.scene.start(CST.SCENES.PLAY);
        });*/
        WebSocketClient.addObjecthandler(GAME_EVENTS.PARTIDA_INICIADA, this.iniciarPartidaHandler);
        await WebSocketClient.initWebSocket();
    }

    iniciarPartidaHandler = async () => {
        if (this.desdeCrear) {
            this.partida = await RestClient.crearUObtenerPartida(this.color);
        } else {
            this.partida = await RestClient.joinPartida();
        }
        this.scene.start(CST.SCENES.PLAY, { ...this.partida.data.partida, idJugador: this.idJugador });
    };
}
