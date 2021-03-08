import { CST } from "./../../CST";
import * as RestClient from "../services/rest-client";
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
        this.add
            .text(this.game.renderer.width / 4, 100, "*** BATALLA AEREA WORLD WAR I ***", {
                font: "32px Arial",
                color: "#fff",
                align: "center",
            })
            .setDepth(1)
            .setVisible(true);

        this.playButtonRojo = this.add
            .text(this.game.renderer.width / 4, 200, " Crear juego siendo de Los Alieados (rojos) ", {
                font: "26px Arial",
                color: "#d20d30",
                align: "center",
                backgroundColor: "#fff",
            })
            .setDepth(1)
            .setVisible(false)
            .on("pointerup", () => {
                clearInterval(this.intervalPlayId);
                this.scene.start(CST.SCENES.LobbyScene, { idJugador: 1, color: COLOR_ROJO, desdeCrear: true });
                this.sound.stopAll();
            });

        this.playButtonAzul = this.add
            .text(this.game.renderer.width / 4, 300, " Crear juego siendo de Tripe Alianza (azules) ", {
                font: "26px Arial",
                color: "#264085",
                align: "center",
                backgroundColor: "#fff",
            })
            .setDepth(1)
            .setVisible(false)
            .on("pointerup", () => {
                clearInterval(this.intervalPlayId);
                this.scene.start(CST.SCENES.LobbyScene, { idJugador: 1, color: COLOR_AZUL, desdeCrear: true });
                this.sound.stopAll();
            });

        this.joinButton = this.add
            .text(this.game.renderer.width / 2, 400, " Unirse a la partida ", {
                font: "26px Arial",
                color: "#ffff28",
                align: "center",
                backgroundColor: "#fff",
            })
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
                    this.add
                        .text(this.game.renderer.width / 4, 500, " Partidas cargadas: ", {
                            font: "22px Arial",
                            color: "#264085",
                            align: "center",
                            backgroundColor: "#fff",
                        })
                        .setDepth(1)
                        .setVisible(true)
                );
                partidas.data.partidas.forEach((partida, index) => {
                    this.partidasGuardadas.push(
                        this.add
                            .text(this.game.renderer.width / 4, 550 + index * 30, partida.nombre_partida, {
                                font: "22px Arial",
                                color: "#264085",
                                align: "center",
                                backgroundColor: "#fff",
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
