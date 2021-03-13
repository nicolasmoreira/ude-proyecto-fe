import { CST } from "../../CST";
import { GAME_EVENTS } from "../common/events";
import * as WebSocketClient from "../services/web-socket-client";
import * as RestClient from "../services/rest-client";
import { Provision } from "../models/provision";
import { Avion } from "../models/avion";
import { Defensa } from "../models/defensa";
import { Proyectil } from "../models/proyectil";

export class FinScene extends Phaser.Scene {
    /*
    protected idJugador: integer;
    protected color: string;*/
    protected VidaDepositoCombustible: number;
    protected VidaDepositoExplosivos: number;
    protected VidaTorreta: number;
    protected CantAviones: number;
    protected desdeCrear: boolean;
  //  protected partida: any;

    protected initData: any;
    protected localPlayer: {
        idJugador: integer;
        aviones: Avion[];
        depositoCombustible: Provision;
        depositoExplosivos: Provision;
        torreta: Defensa;
        artillerias: Defensa[];
    } = {
        idJugador: null,
        aviones: [],
        depositoCombustible: null,
        depositoExplosivos: null,
        torreta: null,
        artillerias: [],
    };
    protected proyectil: Proyectil;
    GameOver: Phaser.GameObjects.Text;

    
    
    constructor() {
        super({
            key: CST.SCENES.FIN,
        });
    }

    
    //async 
    init(data: any) {
        console.log("termino y entro a la partida fin");
      
        console.log(data);
        this.initData = data;
        this.localPlayer.idJugador = this.initData.idJugador; //ESTE ES EL QUE PERDIO
    
    }

    //async 
    create() {
        
        console.log("termino y entro a la partida fin");

        this.add.image(0, 0, CST.IMAGENES.FONDO).setOrigin(0).setDepth(0);
        this.add.image(this.game.renderer.width / 2, 300,CST.IMAGENES.ESPERA).setScale(1.2)

        this.GameOver = this.add.text(this.game.canvas.width / 2, this.game.canvas.height / 2 + 50, 'Game Over');
        this.GameOver.setInteractive();
       // text.setColor('red');
        this.GameOver.setColor('red');
        this.input.on('gameobjectdown', this.clickGameOver);

        this.initData.jugadores.forEach((j) => {
            //intentar crear el objeto jugador 1 y jugador 2
            //Aviones

            j.aviones.forEach((a, i) => {
                let info = {
                    ...a,
                    idJugador: j.idJugador,
                    localPlayer: this.localPlayer,
                    notifyServer: j.idJugador === this.localPlayer.idJugador,
                    selectable: j.idJugador === this.localPlayer.idJugador,
                    enfocado: i === 0 && j.idJugador === this.localPlayer.idJugador,
                };
                let avion = new Avion(
                    this,
                    info.idComponente,
                    info.tipoComponente,
                    info.ubicacionX,
                    info.ubicacionY,
                    info.rotacion,
                    info.vida,
                    info.sprite,
                    //info.frame,
                    1,
                    info.sonido,
                    info.barraCombustible,
                    info.altitudAlta,
                    info.tieneBomba,
                    info.enfocado,
                    info.idJugador,
                    info.notifyServer,
                    info.selectable,
                    
                );
                avion.setScale(0.3);
                if (avion.getIdJugador() == this.localPlayer.idJugador) avion.setInteractive();
                //avion.anims.play("volar");
                if (info.enfocado) {
                    //this.cameras.main.startFollow(avion);
                }
                if (info.idJugador === this.localPlayer.idJugador) {
                    this.localPlayer.aviones.push(<Avion>avion);
                }
            });

            //Depositos de combustible
            let infoDepositoCombustible = {
                ...j.depositoCombustible,
                idJugador: j.idJugador,
                localPlayer: this.localPlayer,
                notifyServer: j.idJugador === this.localPlayer.idJugador,
                selectable: j.idJugador === this.localPlayer.idJugador,
            };

            let depositoCombustible = new Provision(
                this,
                infoDepositoCombustible.idComponente,
                infoDepositoCombustible.tipoComponente,
                infoDepositoCombustible.ubicacionX,
                infoDepositoCombustible.ubicacionY,
                infoDepositoCombustible.rotacion,
                infoDepositoCombustible.vida,
                infoDepositoCombustible.sprite,
                infoDepositoCombustible.sonido,
                infoDepositoCombustible.tipoProvision,
                infoDepositoCombustible.cantProvision,
                infoDepositoCombustible.idJugador,
                infoDepositoCombustible.notifyServer,
                infoDepositoCombustible.selectable,
                infoDepositoCombustible.spriteLateral
            );
            depositoCombustible.setScale(0.9);
            this.localPlayer.depositoCombustible = depositoCombustible;

            //Depositos de explosivos
            let infoDepositoExplosivos = {
                ...j.depositoExplosivos,
                idJugador: j.idJugador,
                localPlayer: this.localPlayer,
                notifyServer: j.idJugador === this.localPlayer.idJugador,
                selectable: j.idJugador === this.localPlayer.idJugador,
            };
            let depositoExplosivos = new Provision(
                this,
                infoDepositoExplosivos.idComponente,
                infoDepositoExplosivos.tipoComponente,
                infoDepositoExplosivos.ubicacionX,
                infoDepositoExplosivos.ubicacionY,
                infoDepositoExplosivos.rotacion,
                infoDepositoExplosivos.vida,
                infoDepositoExplosivos.sprite,
                infoDepositoExplosivos.sonido,
                infoDepositoExplosivos.tipoProvision,
                infoDepositoExplosivos.cantProvision,
                infoDepositoExplosivos.idJugador,
                infoDepositoExplosivos.notifyServer,
                infoDepositoExplosivos.selectable,
                infoDepositoExplosivos.spriteLateral,
            );

            this.localPlayer.depositoExplosivos = depositoExplosivos;

            //Torretas
            let infoTorreta = {
                ...j.torreta,
                idJugador: j.idJugador,
                localPlayer: this.localPlayer,
                notifyServer: j.idJugador === this.localPlayer.idJugador,
                selectable: j.idJugador === this.localPlayer.idJugador,
            };

            let torreta = new Defensa(
                this,
                infoTorreta.idComponente,
                infoTorreta.tipoComponente,
                infoTorreta.ubicacionX,
                infoTorreta.ubicacionY,
                infoTorreta.rotacion,
                infoTorreta.vida,
                infoTorreta.sprite,
                infoTorreta.sonido,
                infoTorreta.tipoDefensa,
                infoTorreta.rangoDisparo,
                infoTorreta.demoraDesplazamiento,
                this.proyectil,
                "spriteLteral",
                infoTorreta.idJugador,
                infoTorreta.notifyServer,
                infoTorreta.selectable
            );
            torreta.setScale(0.15);
            this.localPlayer.torreta = torreta;

            //Artillerias
            j.artillerias.forEach((ar, i) => {
                let infoAr = {
                    ...ar,
                    idJugador: j.idJugador,
                    localPlayer: this.localPlayer,
                    notifyServer: j.idJugador === this.localPlayer.idJugador,
                    selectable: j.idJugador === this.localPlayer.idJugador,
                    enfocado: i === 0 && j.idJugador === this.localPlayer.idJugador,
                };

                let artilleria = new Defensa(
                    this,
                    infoAr.idComponente,
                    infoAr.tipoComponente,
                    infoAr.ubicacionX,
                    infoAr.ubicacionY,
                    infoAr.rotacion,
                    infoAr.vida,
                    infoAr.sprite,
                    infoAr.sonido,
                    infoAr.tipoDefensa,
                    infoAr.rangoDisparo,
                    infoAr.demoraDesplazamiento,
                    this.proyectil,
                    "spriteLteral",
                    infoAr.idJugador,
                    infoAr.notifyServer,
                    infoAr.selectable
                );

                /*if(artilleria.getIdJugador()==this.localPlayer.idJugador)
                    artilleria.setInteractive();
                */
                artilleria.setScale(0.3);
                if (infoAr.enfocado) {
                    //this.cameras.main.startFollow(avion);
                }
                if (j.idJugador === this.localPlayer.idJugador) {
                    this.localPlayer.artillerias.push(<Defensa>artilleria);
                }
            });
        });

        //de todo lo anterior tomo los numeros de vida de cada componente player 1
        this.VidaDepositoCombustible = this.localPlayer.depositoCombustible.getVida();        
        this.VidaDepositoExplosivos = this.localPlayer.depositoExplosivos.getVida();
        this.VidaTorreta = this.localPlayer.torreta.getVida();
        this.CantAviones =0
        
        this.localPlayer.aviones.forEach((av) => {
            if (av.getVida() > 0) {
                this.CantAviones ++;
            }
        });

        console.log("Player " + this.localPlayer.idJugador);
        console.log("VidaDepositoCombustible " + this.VidaDepositoCombustible);
        console.log("VidaDepositoExplosivos " + this.VidaDepositoExplosivos);

        /*NO SE AUN COMO MOSTRAR LOS DATOS SEPARADOS POR CADA JUGADOR*/ 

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
