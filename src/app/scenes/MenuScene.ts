import { CST } from "./../../CST";
import * as RestClient from "../services/rest-client";
import CONFIG from "../common/config";
const COLOR_ROJO = "ROJO";
const COLOR_AZUL = "AZUL";
export class MenuScene extends Phaser.Scene {
    protected playButtonRojo = null;
    protected playButtonAzul = null;
    protected joinButton = null;
    protected intervalPlayId = null;
    protected partidasGuardadas: Array<any> = new Array();

    constructor() {
        super({
            key: CST.SCENES.MENU,
        });
    }

    init(data: any) {}

    async create() {
        this.add.image(0, 0, CST.IMAGENES.FONDO).setOrigin(0).setDepth(0);
        this.add.image(this.game.renderer.width / 2, 150, CST.IMAGENES.TITULO).setScale(1.2);
        this.add.image(this.game.renderer.width / 2, 330, CST.IMAGENES.INICIAR).setScale(0.9);
        let musica = this.sound.add(CST.AUDIO.ESCENAS, { loop: true, volume: CONFIG.SONIDO_VOLUMEN });
        musica.play();
        this.playButtonRojo = this.add
            .image(450, 450, CST.IMAGENES.BANDOROJO)
            .setScale(0.9)
            .setDepth(1)
            .setVisible(false)
            .on("pointerup", () => {
                clearInterval(this.intervalPlayId);
                this.scene.start(CST.SCENES.LobbyScene, { idJugador: 1, color: COLOR_ROJO, desdeCrear: true });
                this.sound.stopAll();
            });

        this.playButtonAzul = this.add
            .image(855, 450, CST.IMAGENES.BANDOAZUL)
            .setScale(0.9)
            .setDepth(1)
            .setVisible(false)
            .on("pointerup", () => {
                clearInterval(this.intervalPlayId);
                this.scene.start(CST.SCENES.LobbyScene, { idJugador: 1, color: COLOR_AZUL, desdeCrear: true });
                this.sound.stopAll();
            });

        this.joinButton = this.add
            .image(this.game.renderer.width / 2, 450, CST.IMAGENES.UNIRSE)
            .setScale(0.9)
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
                this.partidasGuardadas.forEach((partidaGuardada) => {
                    partidaGuardada.setVisible(false);
                });
            }
        }, 1000);

        setTimeout(async () => {
            let partidas = await RestClient.listadoPartidas();
            if (partidas.data.partidas) {
                this.partidasGuardadas.push(
                    this.add.image(300, 765, CST.IMAGENES.CARGARPARTIDA).setScale(0.9).setDepth(1).setVisible(true)
                );
                partidas.data.partidas.forEach((partida, index) => {
                    this.partidasGuardadas.push(
                        this.add
                            .text(this.game.renderer.width / 2, 680 + index * 30, partida.nombre_partida, {
                                font: "24px Arial",
                                color: "#780B35",
                                align: "center",
                                backgroundColor: "#ffffff80",
                            })
                            .setDepth(1)
                            .setVisible(true)
                            .setInteractive()
                            .on("pointerup", async () => {
                                clearInterval(this.intervalPlayId);
                                await RestClient.cargarPartida(partida.codigo);
                                this.scene.start(CST.SCENES.LobbyScene, {
                                    idJugador: 1,
                                    color: COLOR_AZUL,
                                    desdeCrear: true,
                                });
                                this.sound.stopAll();
                            })
                    );
                });
            }
        }, 2000);
    }
}
