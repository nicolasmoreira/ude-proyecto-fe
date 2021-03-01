import { CST } from "./../../CST";
import * as RestClient from "../services/rest-client";
const COLOR_ROJO = "ROJO";
const COLOR_AZUL = "AZUL";
export class MenuScene extends Phaser.Scene {
    protected playButton = null;
    protected joinButton = null;
    protected intervalPlayId = null;
    constructor() {
        super({
            key: CST.SCENES.MENU,
        });
    }

    init(data: any) {}

    async create() {
        this.add.image(this.game.renderer.width / 2, this.game.renderer.height * 0.2, CST.IMAGENES.TITULO).setDepth(1);
        this.add.image(0, 0, CST.IMAGENES.FONDO).setOrigin(0).setDepth(0);
        this.playButton = this.add
            .image(this.game.renderer.width / 2, this.renderer.height / 2, CST.IMAGENES.PLAY)
            .setDepth(1)
            .setVisible(false)
            .on("pointerup", () => {
                clearInterval(this.intervalPlayId);
                this.scene.start(CST.SCENES.LobbyScene, { idJugador: 1, color: COLOR_ROJO });
                this.sound.stopAll();
            });
        this.joinButton = this.add
            .image(this.game.renderer.width / 4, this.renderer.height / 4, CST.IMAGENES.PLAY)
            .setDepth(1)
            .setVisible(false)
            .on("pointerup", () => {
                clearInterval(this.intervalPlayId);
                this.scene.start(CST.SCENES.LobbyScene, { idJugador: 2, color: COLOR_AZUL });
                this.sound.stopAll();
            });

        this.intervalPlayId = setInterval(async () => {
            let partida = await RestClient.joinPartida();
            if (partida.data.partida == null) {
                this.playButton.setVisible(true).setInteractive();
                this.joinButton.setVisible(false);
            } else {
                this.joinButton.setVisible(true).setInteractive();
                this.playButton.setVisible(false);
            }
        }, 1000);
    }
}
