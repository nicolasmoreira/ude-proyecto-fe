import { CST } from "../../CST";
import { GAME_EVENTS } from "../common/events";
import * as WebSocketClient from "../services/web-socket-client";
import * as RestClient from "../services/rest-client";
import { Provision } from "../models/provision";
import { Avion } from "../models/avion";
import { Defensa } from "../models/defensa";

export class FinScene extends Phaser.Scene {
    protected idJugador: number;
    protected idJugadorLoser: number;
    protected partidaData: any;
    protected gameOver: Phaser.GameObjects.Text;

    protected vidaDepositoCombustiblePlayer1: number = 0;
    protected vidaDepositoExplosivosPlayer1: number = 0;
    protected vidaTorretaPlayer1: number = 0;
    protected cantAvionesPlayer1: number = 0;

    protected vidaDepositoCombustiblePlayer2: number = 0;
    protected vidaDepositoExplosivosPlayer2: number = 0;
    protected vidaTorretaPlayer2: number = 0;
    protected cantAvionesPlayer2: number = 0;

    constructor() {
        super({
            key: CST.SCENES.FinScene,
        });
    }

    init(data: any) {
        this.idJugador = data.idJugador;
        this.idJugadorLoser = data.idJugadorLoser;
    }

    async create() {
        this.add.image(0, 0, CST.IMAGENES.FONDO).setOrigin(0).setDepth(0);
        this.add.image(this.game.renderer.width / 2, 300, CST.IMAGENES.ESPERA).setScale(1.2);

        this.gameOver = this.add
            .text(this.game.canvas.width / 2, this.game.canvas.height / 2 + 50, "Game Over")
            .setInteractive()
            .setColor("red");
        this.input.on("gameobjectdown", async () => {
            try {
                await RestClient.finalizarPartida();
            } finally {
                WebSocketClient.disconnectWs();
                this.scene.start(CST.SCENES.MENU);
            }
        });

        //Fetch data from server
        this.partidaData = await RestClient.joinPartida();

        console.log(this.partidaData);

        //PLAYER 1 - SUMMARY
        this.vidaDepositoCombustiblePlayer1 = this.partidaData.data.partida.jugadores[0].depositoCombustible.vida;
        this.vidaDepositoExplosivosPlayer1 = this.partidaData.data.partida.jugadores[0].depositoExplosivos.vida;
        this.vidaTorretaPlayer1 = this.partidaData.data.partida.jugadores[0].torreta.vida;
        this.partidaData.data.partida.jugadores[0].aviones.forEach((av) => {
            if (av.vida > 0) {
                this.cantAvionesPlayer1++;
            }
        });

        //PLAYER 2 - SUMMARY
        this.vidaDepositoCombustiblePlayer2 = this.partidaData.data.partida.jugadores[1].depositoCombustible.vida;
        this.vidaDepositoExplosivosPlayer2 = this.partidaData.data.partida.jugadores[1].depositoExplosivos.vida;
        this.vidaTorretaPlayer2 = this.partidaData.data.partida.jugadores[1].torreta.vida;
        this.partidaData.data.partida.jugadores[1].aviones.forEach((av) => {
            if (av.vida > 0) {
                this.cantAvionesPlayer2++;
            }
        });

        if (this.idJugador !== this.idJugadorLoser) {
            console.log("GANASTE..");
        } else {
            console.log("VOS PERDISTE SORRY..");
        }

        //PLAYER 1
        console.log("vidaDepositoCombustiblePlayer1: " + this.vidaDepositoCombustiblePlayer1);
        console.log("vidaDepositoExplosivosPlayer1: " + this.vidaDepositoExplosivosPlayer1);
        console.log("vidaTorretaPlayer1: " + this.vidaTorretaPlayer1);
        console.log("cantAvionesPlayer1: " + this.cantAvionesPlayer1);

        //PLAYER 2
        console.log("vidaDepositoCombustiblePlayer2: " + this.vidaDepositoCombustiblePlayer2);
        console.log("vidaDepositoExplosivosPlayer2: " + this.vidaDepositoExplosivosPlayer2);
        console.log("vidaTorretaPlayer2: " + this.vidaTorretaPlayer2);
        console.log("cantAvionesPlayer2: " + this.cantAvionesPlayer2);
    }
}
