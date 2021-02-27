import { CST } from "../../CST";
import { GAME_EVENTS } from "../../app/common/events";
import * as WebSocketClient from "../services/web-socket-client";
import * as RestClient from "../services/rest-client";

export class LobbyScene extends Phaser.Scene {
    private idJugador: integer;

    constructor() {
        super({
            key: CST.SCENES.LobbyScene,
        });
    }

    init(data: any) {
        this.idJugador = data.idJugador;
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
        WebSocketClient.addObjecthandler(GAME_EVENTS.PARTIDA_INICIADA, this.crearPartidaHandler);
        await WebSocketClient.initWebSocket();
    }

    crearPartidaHandler = async () => {
        const partida = await RestClient.crearPartida();
        this.scene.start(CST.SCENES.PLAY, { ...partida.data.partida, idJugador: this.idJugador });
    };
}
