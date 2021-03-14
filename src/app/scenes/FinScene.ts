import { CST } from "../../CST";
import * as WebSocketClient from "../services/web-socket-client";
import * as RestClient from "../services/rest-client";

export class FinScene extends Phaser.Scene {
    protected idJugadorWinner: number;
    protected idJugadorLoser: number;
    protected partidaData: any;
    protected playAgain = null;
    protected ganaPlayer1 = null;
    protected ganaPlayer2 = null;
    protected pierdePlayer1 = null;
    protected pierdePlayer2 = null;

    protected vidaDepositoCombustiblePlayer1: number = 0;
    protected textoCombustiblePlayer1: Phaser.GameObjects.Text; 
    protected vidaDepositoExplosivosPlayer1: number = 0;
    protected textoExplosivosPlayer1: Phaser.GameObjects.Text;
    protected vidaTorretaPlayer1: number = 0;
    protected textoTorretaPlayer1: Phaser.GameObjects.Text;
    protected cantAvionesPlayer1: number = 0;
    protected textocantAvionesPlayer1: Phaser.GameObjects.Text;
    protected colorPlayer1 = null;
    protected soyElPlayer1: number;

    protected vidaDepositoCombustiblePlayer2: number = 0;
    protected textoCombustiblePlayer2: Phaser.GameObjects.Text;
    protected vidaDepositoExplosivosPlayer2: number = 0;
    protected textoExplosivosPlayer2: Phaser.GameObjects.Text;
    protected vidaTorretaPlayer2: number = 0;
    protected textoTorretaPlayer2: Phaser.GameObjects.Text;
    protected cantAvionesPlayer2: number = 0;
    protected textocantAvionesPlayer2: Phaser.GameObjects.Text;
    protected colorPlayer2 = null;
    protected soyElPlayer2: number;

    constructor() {
        super({
            key: CST.SCENES.FinScene,
        });
    }

    init(data: any) {
        this.idJugadorWinner = data.idJugador; //esto(data.idJugador) viene de play, no confundirme
        this.idJugadorLoser = data.idJugadorLoser; //esto(data.idJugadorLoser) viene de play, no confundirme
    }

    async create() {
        this.add.image(0, 0, CST.IMAGENES.FONDO).setOrigin(0).setDepth(0);
        this.add.image(this.game.renderer.width / 2, 150, CST.IMAGENES.TITULO).setScale(1.2);

        this.playAgain = this.add
            .image(165, 10, CST.IMAGENES.JUGAROTRAVEZ).setScale(0.4).setDepth(1)
            .setVisible(true).setInteractive()
        this.input.on("gameobjectdown", async () => {
            try {
                await RestClient.finalizarPartida();
            } finally {
                WebSocketClient.disconnectWs();
                this.scene.start(CST.SCENES.MENU);
            }
        });

        this.ganaPlayer1 = this.add
            .image(450, 450, CST.IMAGENES.GANAPL1).setScale(0.9).setDepth(1)
            .setVisible(false)

        this.ganaPlayer2 = this.add
            .image(450, 450, CST.IMAGENES.GANAPL2).setScale(0.9) .setDepth(1)
            .setVisible(false)

        this.pierdePlayer1 = this.add
            .image(855, 450, CST.IMAGENES.PIERDEPL1).setScale(0.9) .setDepth(1)
            .setVisible(false)

         this.pierdePlayer2 = this.add
            .image(855, 450, CST.IMAGENES.PIERDEPL2).setScale(0.9) .setDepth(1)
            .setVisible(false)


        //Fetch data from server
        this.partidaData = await RestClient.joinPartida();
        console.log(this.partidaData);

        //PLAYER 1 - SUMMARY
        this.vidaDepositoCombustiblePlayer1 = this.partidaData.data.partida.jugadores[0].depositoCombustible.vida;
        this.vidaDepositoExplosivosPlayer1 = this.partidaData.data.partida.jugadores[0].depositoExplosivos.vida;
        this.vidaTorretaPlayer1 = this.partidaData.data.partida.jugadores[0].torreta.vida;
        this.colorPlayer1 = this.partidaData.data.partida.jugadores[0].bando;
        this.soyElPlayer1 = this.partidaData.data.partida.jugadores[0].idJugador;
        this.partidaData.data.partida.jugadores[0].aviones.forEach((av) => {
            if (av.vida > 0) {
                this.cantAvionesPlayer1++;
            }
        });

        //PLAYER 2 - SUMMARY
        this.vidaDepositoCombustiblePlayer2 = this.partidaData.data.partida.jugadores[1].depositoCombustible.vida;
        this.vidaDepositoExplosivosPlayer2 = this.partidaData.data.partida.jugadores[1].depositoExplosivos.vida;
        this.vidaTorretaPlayer2 = this.partidaData.data.partida.jugadores[1].torreta.vida;
        this.colorPlayer2 = this.partidaData.data.partida.jugadores[1].bando;
        this.soyElPlayer2 = this.partidaData.data.partida.jugadores[1].idJugador;
        this.partidaData.data.partida.jugadores[1].aviones.forEach((av) => {
            if (av.vida > 0) {
                this.cantAvionesPlayer2++;
            }
        });

        //if (this.idJugadorWinner !== this.idJugadorLoser) {
            //ACA MUESTRA COSAS EN LA PANTALLA DEL QUE GANÓ
            console.log("GANASTE..");
            console.log("gano el jugador con id:" + this.idJugadorWinner);
            console.log("perdio el jugador con id:" + this.idJugadorLoser);
            console.log(this.colorPlayer1);
            console.log(this.partidaData.data.partida.jugadores[0].idJugador);
            console.log("entre medio");
            console.log(this.colorPlayer2);
            console.log(this.partidaData.data.partida.jugadores[1].idJugador);
       // } else {
            //ACA MUESTRA COSAS EN LA PANTALLA DEL QUE PERDIÓ
       //     console.log("VOS PERDISTE SORRY..");
     //   }

        //PLAYER 1
        this.textoCombustiblePlayer1 = this.add.text(350, 500, "Vida depósito combustible: "+ this.vidaDepositoCombustiblePlayer1, { font: "20px Arial" , color: "black"}).setDepth(10).setVisible(true).setBackgroundColor("white");
        this.textoExplosivosPlayer1 = this.add.text(350, 520, "Vida depósito explosivos: "+ this.vidaDepositoExplosivosPlayer1, { font: "20px Arial" , color: "black"}).setDepth(10).setVisible(true).setBackgroundColor("white");
        this.textoTorretaPlayer1 = this.add.text(350, 540, "Vida torreta: "+ this.vidaTorretaPlayer1, { font: "20px Arial" , color: "black"}).setDepth(10).setVisible(true).setBackgroundColor("white");
        this.textocantAvionesPlayer1 = this.add.text(350, 560, "Cantidad de aviones vivos: "+ this.cantAvionesPlayer1, { font: "20px Arial" , color: "black"}).setDepth(10).setVisible(true).setBackgroundColor("white");
        console.log("vidaDepositoCombustiblePlayer1: " + this.vidaDepositoCombustiblePlayer1);
        console.log("vidaDepositoCombustiblePlayer1: " + this.vidaDepositoCombustiblePlayer1);
        console.log("vidaDepositoExplosivosPlayer1: " + this.vidaDepositoExplosivosPlayer1);
        console.log("vidaTorretaPlayer1: " + this.vidaTorretaPlayer1);
        console.log("cantAvionesPlayer1: " + this.cantAvionesPlayer1);

        //PLAYER 2
        this.textoCombustiblePlayer2 = this.add.text(755, 500, "Vida depósito combustible: "+ this.vidaDepositoCombustiblePlayer2, { font: "20px Arial" , color: "black"}).setDepth(10).setVisible(true).setBackgroundColor("white");
        this.textoExplosivosPlayer2 = this.add.text(755, 520, "Vida depósito explosivos: "+ this.vidaDepositoExplosivosPlayer2, { font: "20px Arial" , color: "black"}).setDepth(10).setVisible(true).setBackgroundColor("white");
        this.textoTorretaPlayer2 = this.add.text(755, 540, "Vida torreta: "+ this.vidaTorretaPlayer2, { font: "20px Arial" , color: "black"}).setDepth(10).setVisible(true).setBackgroundColor("white");
        this.textocantAvionesPlayer2 = this.add.text(755, 560, "Cantidad de aviones vivos: "+ this.cantAvionesPlayer2, { font: "20px Arial" , color: "black"}).setDepth(10).setVisible(true).setBackgroundColor("white");
        console.log("vidaDepositoCombustiblePlayer2: " + this.vidaDepositoCombustiblePlayer2);
        console.log("vidaDepositoExplosivosPlayer2: " + this.vidaDepositoExplosivosPlayer2);
        console.log("vidaTorretaPlayer2: " + this.vidaTorretaPlayer2);
        console.log("cantAvionesPlayer2: " + this.cantAvionesPlayer2);
        
        //NO FUNCI0NA
        console.log("EMPEZAMOS GENTE");
        console.log(this.idJugadorWinner);
        console.log(this.soyElPlayer1);
        console.log(this.idJugadorLoser);
        console.log(this.soyElPlayer2);
        if(this.idJugadorWinner == this.soyElPlayer1 && this.idJugadorLoser == this.soyElPlayer2){
            console.log("entre");
            this.ganaPlayer1.setVisible(true);
            this.pierdePlayer2.setVisible(true);
        }
        //else {
          //  if(this.idJugadorWinner === this.soyElPlayer2) {
            //    this.ganaPlayer2.setVisible(true);
              //  this.pierdePlayer1.setVisible(true);
            //}
       // }
        }
}
