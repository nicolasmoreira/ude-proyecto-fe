import { CST } from "../../CST";
import { GAME_EVENTS } from "../common/events";
import * as WebSocketClient from "../services/web-socket-client";
import * as RestClient from "../services/rest-client";

export class FinScene extends Phaser.Scene {
    protected idJugador: integer;
    protected color: string;
    protected desdeCrear: boolean;
    protected partida: any;
    
    GameOver: Phaser.GameObjects.Text;

    
    
    constructor() {
        super({
            key: CST.SCENES.FIN,
        });
    }

    
    async init(data: any) {
        console.log("termino y entro a la partida fin");
        this.idJugador = data.idJugador;
        this.color = data.color;
        this.desdeCrear = data.desdeCrear;
        if (this.desdeCrear) {
        //  this.partida = await RestClient.crearUObtenerPartida(this.color);
        } else {
            this.partida = await RestClient.joinPartida();
        }
    }

    async create() {

        console.log("termino y entro a la partida fin");

        this.add.image(0, 0, CST.IMAGENES.FONDO).setOrigin(0).setDepth(0);
        this.add.image(this.game.renderer.width / 2, 300,CST.IMAGENES.ESPERA).setScale(1.2)

        this.GameOver = this.add.text(this.game.canvas.width / 2, this.game.canvas.height / 2 + 50, 'Game Over');
        this.GameOver.setInteractive();
       // text.setColor('red');
        this.GameOver.setColor('red');
        this.input.on('gameobjectdown', this.clickGameOver);

       /* WebSocketClient.addObjecthandler(GAME_EVENTS.PARTIDA_INICIADA, this.iniciarPartidaHandler);
        await WebSocketClient.initWebSocket();*/
    }


    clickGameOver = async () => {
        try {
          //server.removerListeners();
          //server.desconectarWs();
          await RestClient.finalizarPartida();
        } finally {
          this.scene.start(CST.SCENES.MENU);
        }
      }

/*
    iniciarPartidaHandler = async () => {
        if (this.desdeCrear) {
            this.partida = await RestClient.crearUObtenerPartida(this.color);
        } else {
            this.partida = await RestClient.joinPartida();
        }
        this.scene.start(CST.SCENES.FIN, { ...this.partida.data.partida, idJugador: this.idJugador });
    };
  */  
}
