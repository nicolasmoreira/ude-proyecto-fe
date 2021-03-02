import { CST } from "./../../CST";
import * as RestClient from "../services/rest-client";
const COLOR_ROJO = "ROJO";
const COLOR_AZUL = "AZUL";
export class MenuScene extends Phaser.Scene {
    protected playButtonRojo = null;
    protected playButtonAzul = null;
    protected joinButton = null;
    protected intervalPlayId = null;
    constructor() {
        super({
            key: CST.SCENES.MENU,
        });
    }

    init(data: any) {}

    async create() {
        this.add.image(0, 0, CST.IMAGENES.FONDO).setOrigin(0).setDepth(0);
        this.add
            .text(this.game.renderer.width / 4, 100, "*** BATALLA AEREA WORLD WAR I ***", {/* fill: "#fff"*/ })
            .setDepth(1)
            .setVisible(true);

        this.playButtonRojo = this.add
            .text(this.game.renderer.width / 4, 200, "Crear juego siendo de Los Alieados (rojos)", {/* fill: "#d20d30"*/ })
            .setDepth(1)
            .setVisible(false)
            .on("pointerup", () => {
                clearInterval(this.intervalPlayId);
                this.scene.start(CST.SCENES.LobbyScene, { idJugador: 1, color: COLOR_ROJO, desdeCrear: true });
                this.sound.stopAll();
            });

        this.playButtonAzul = this.add
            .text(this.game.renderer.width / 4, 300, "Crear juego siendo de Tripe Alianza (azules)", {
               /* fill: "#264085",*/
            })
            .setDepth(1)
            .setVisible(false)
            .on("pointerup", () => {
                clearInterval(this.intervalPlayId);
                this.scene.start(CST.SCENES.LobbyScene, { idJugador: 1, color: COLOR_AZUL, desdeCrear: true });
                this.sound.stopAll();
            });

        this.joinButton = this.add
            .text(this.game.renderer.width / 2, 400, "Unirse a la partida", {/* fill: "#ffff28" */})
            .setDepth(1)
            .setVisible(false)
            .on("pointerup", () => {
                clearInterval(this.intervalPlayId);
                this.scene.start(CST.SCENES.LobbyScene, { idJugador: 2, color: null, desdeCrear: false });
                this.sound.stopAll();
            });

        this.intervalPlayId = setInterval(async () => {
            let partida = await RestClient.joinPartida();
            if (partida.data.partida == null) {
                this.playButtonRojo.setVisible(true).setInteractive();
                this.playButtonAzul.setVisible(true).setInteractive();
                this.joinButton.setVisible(false);
            } else {
                this.joinButton.setVisible(true).setInteractive();
                this.playButtonRojo.setVisible(false);
                this.playButtonAzul.setVisible(false);
            }
        }, 1000);
    }
}
