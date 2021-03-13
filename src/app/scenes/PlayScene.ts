import { CST } from "../../CST";
import CONFIG from "../common/config";
import DISPARARANIMS from "../common/dispararanim";
import { GAME_EVENTS } from "../common/events";

import { Avion } from "../models/avion";
import { Defensa } from "../models/defensa";
import { Provision } from "../models/provision";
import { Proyectil } from "../models/proyectil";
import * as RestClient from "../services/rest-client";
import { notifyServer } from "../services/web-socket-client";
import * as WebSocketClient from "../services/web-socket-client";
import { MenuScene } from "./MenuScene";

export class PlayScene extends Phaser.Scene {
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
    protected artilleria1: Defensa;
    protected proyectil: Proyectil;
    private fog: Phaser.GameObjects.Rectangle;
    private cono: Phaser.GameObjects.Sprite;
    protected combustibleRestante: Phaser.GameObjects.Text; //deberia ir es lateral
    protected vidarestante: Phaser.GameObjects.Text; //deberia ir en lateral
    protected TieneBombaAvion: Phaser.GameObjects.Text; //deberia ir en lateral
    protected pausar: Phaser.GameObjects.Text;    
    protected avionActual: Avion;
    protected artilleriaActual:Defensa
    protected delayLateral: number;
    protected vistalateral: Phaser.GameObjects.Image;
    protected camara: Phaser.Cameras.Scene2D.Camera;
    protected cursorkeys: {
        left: any;
        right: any;
        up: any;
        down: any;
        space?: Phaser.Input.Keyboard.Key;
        shift?: Phaser.Input.Keyboard.Key;
    };
    constructor() {
        super({
            key: CST.SCENES.PLAY,
        });
        
        WebSocketClient.addObjecthandler(GAME_EVENTS.PARTIDA_DETENIDA, this.updateLocalPosition);
        WebSocketClient.addObjecthandler(GAME_EVENTS.PARTIDA_FINALIZADA, this.updatefinalizarPartida);
        
    }

    
    /*      finalizarPartida     */
    
    public updatefinalizarPartida = (data): void =>{
        if (this.localPlayer.idJugador != data.idJugador){
            this.finalizarPartida(this.localPlayer.idJugador);
        }
    };

    public notifyfinalizarPartida(): void {
        WebSocketClient.notifyServer(GAME_EVENTS.PARTIDA_FINALIZADA, {
            idJugador: this.localPlayer.idJugador,                       
        });
    };

    public async finalizarPartida(idJugador) {
        let datosPartida = await RestClient.joinPartida();
        console.log("antes de entrar al fin scene" + idJugador);
        console.log(datosPartida);
        
        this.scene.start(CST.SCENES.FIN, { ...datosPartida.data.partida, idJugador: idJugador });
        /*let CantAviones = 0;
        this.localPlayer.aviones.forEach((av) => {
            if (av.getVida() > 0) {
                CantAviones ++;
            }
        });

        this.scene.start(CST.SCENES.FIN, {
            idJugador: idJugador ,
           // VidaDepositoCombustible : this.localPlayer.depositoCombustible.getVida(),
           // VidaDepositoExplosivos : this.localPlayer.depositoExplosivos.getVida(),
           // VidaTorreta: this.localPlayer.torreta.getVida(),
           // CantAviones: CantAviones,
            color: null,
            desdeCrear: false });*/


    };



    /*pausar partida*/ 
    public updateLocalPosition = (data): void => {
        if (this.localPlayer.idJugador != data.idJugador){
            CONFIG.PAUSADO = data.PAUSADO;
            //el log enlentece el juego, podriamos mostrar los botones solo para el player 1
            //console.log(CONFIG.PAUSADO);
            //console.log("mi player " + data.idJugador);
            
            if (CONFIG.PAUSADO){                
                this.pausar.setText("Reanudar");
                //this.scene.pause();
            }else
                this.pausar.setText("Pause");
                //this.scene.wake();
        }
                
    };

   
    
    public PausarJuego(): void {                   
        WebSocketClient.notifyServer(GAME_EVENTS.PARTIDA_DETENIDA, {
            idJugador: this.localPlayer.idJugador,
            PAUSADO: CONFIG.PAUSADO,
        });  
    }


    init(data: any) {
        console.log(data);
        this.initData = data;
        this.localPlayer.idJugador = this.initData.idJugador;
    }

    preload() {}

    async create() {
        
        this.physics.world.setBoundsCollision();

        this.add
            .text(10, 120, "SALVAR PARTIDA", {
                font: "16px Courier",
                color: "#264085",
                align: "center",
                backgroundColor: "#fff",
            })
            .setDepth(10)
            .setVisible(true)
            .setInteractive()
            .on("pointerup", async () => {
                const c = confirm("¿Desea guardar la partida actual?");
                if (c) {
                    await RestClient.salvarPartida();
                }
            });

            //abandonar partida
            this.add
            .text(10, 90, "ABANDONAR PARTIDA", {
                font: "16px Courier",
                color: "#264085",
                align: "center",
                backgroundColor: "#fff",
            })
            .setDepth(10)
            .setVisible(true)
            .setInteractive()
            .on("pointerup", async () => {
                const c = confirm("¿Desea abandonar la partida?");
                if (c) {
                    
                    this.finalizarPartida(this.localPlayer.idJugador);          
                    this.notifyfinalizarPartida(); 
                }
            });
        //this.cono=this.add.sprite(400,400,CST.IMAGENES.CONO).setDepth(10).setScale(0.4)

        this.combustibleRestante = this.add.text(10, 640, "Combustible", { font: "20px Courier" }).setDepth(10);
        this.combustibleRestante.setFill("white");
        //this.combustibleRestante.setBackgroundColor("black");
        this.combustibleRestante.setVisible(false);
        this.vidarestante = this.add.text(10, 700, "Vida", { font: "20px Courier" }).setDepth(10);
        this.vidarestante.setFill("white");
        //this.vidarestante.setBackgroundColor("black");
        this.vidarestante.setVisible(false);
        this.TieneBombaAvion = this.add.text(10, 680, "Tiene bomba", { font: "20px Courier" }).setDepth(10);
        this.TieneBombaAvion.setFill("white");
        //this.TieneBombaAvion.setBackgroundColor("black");
        this.TieneBombaAvion.setVisible(false);
        this.add.image(100,680,CST.IMAGENES.TABLERO).setScale(0.2).setDepth(5)
        this.pausar = this.add.text(10, 70, "Pausar", { font: "20px Courier" }).setDepth(10);
        this.pausar.setInteractive();
        this.camara = this.cameras.add(0, 510, 90, 90, true).setZoom(1.5).setVisible(false);
        //this.camara.ignore(this.vistalateral)
        this.delayLateral = 1;
        this.anims.create(DISPARARANIMS);
        this.proyectil = new Proyectil(
            this,
            5,
            "proyectil",
            100,
            100,
            0,
            10,
            "la foto de la bala",
            "el sonido de la bala",
            "municion",
            100
        );
        this.add.image(0, 0, CST.IMAGENES.FONDOPLAY).setOrigin(0).setDepth(0).setScale(1.05);
        this.vistalateral=this.add.image(640, 803, CST.IMAGENES.FONDOLATERAL);
        this.physics.world.setBounds(0, 0, 1280, 768);
        this.physics.world.setBoundsCollision();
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
    }

    update(time: number, delta: number) {
        
        this.delayLateral = this.delayLateral - 1;
        //if(this.localPlayer.idJugador==)
        //delta 16.666 a 60fps
        var seleccionadoAvion = CONFIG.avionEnfocado;
        var seleccionadoArtilleria = CONFIG.artilleriaEnfocada
        
        if (CONFIG.avionEnfocado != -1) {
            
            this.avionActual = this.localPlayer.aviones.find((av) => av.getIdComponente() == seleccionadoAvion);
            this.camara.centerOn(this.avionActual.x, this.avionActual.y);
            if (this.avionActual.getVida() == 0) {
                this.camara.setVisible(false);
            } else {
                this.camara.setVisible(true);
            }
        
            if (this.avionActual != null && this.avionActual.getIdJugador() == this.localPlayer.idJugador) {
                this.avionActual.setEnfocado(true);
                //if (!this.scene.isActive("LateralScene")) {

                //desenfocar avion
                if (this.input.activePointer.rightButtonDown()) {
                    // || this.input.keyboard.checkDown(this.cursorkeys.esc))
                    CONFIG.avionEnfocado = -1;
                    this.avionActual.setEnfocado(false);
                    //console.log("apreta el fondo");
                }

                this.localPlayer.aviones.forEach((av) => {
                    if (av.getIdComponente() != seleccionadoAvion) {
                        av.setEnfocado(false);
                    }
                });
               //this.avionActual.body.stop()
                //  -----------------------------
                //    ESTO ESTA BUENISIMO PERO GENERA LAG...ABAJO IMPLEMENTACION A HUEVO
                /*
                if (this.delayLateral < 0) {
                    this.scene.run("LateralScene", this.avionActual);
                    this.delayLateral = 60;
                }
                */
                //  -----------------------------

                //console.log("mostre la vista lateral");
                // }
                if (CONFIG.avionEnfocado != -1) {
                    this.combustibleRestante.setText("   Gas " + this.avionActual.getBarraCombustible().toFixed(1));
                    this.vidarestante.setText("   Vida " + this.avionActual.getVida());
                    if(this.avionActual.getTieneBomba())
                    {
                        this.TieneBombaAvion.setText("   Bomba: 1 ");

                    }
                    else
                    {

                        this.TieneBombaAvion.setText("   Bomba: 0 ");
                    }
                    
                    this.combustibleRestante.setVisible(true);
                    this.vidarestante.setVisible(true);
                    this.TieneBombaAvion.setVisible(true);
                }

                //aca estaba el pause        
           

            } else {
                //this.scene.stop("LateralScene");
            }

      
        }
        if (CONFIG.artilleriaEnfocada != -1) {
            
                

            this.artilleriaActual = this.localPlayer.artillerias.find((ar) => ar.getIdComponente() == seleccionadoArtilleria);
            if (this.artilleriaActual != null && this.artilleriaActual.getIdJugador() == this.localPlayer.idJugador) {
                this.artilleriaActual.setEnfocado(true);
            }
           
            this.localPlayer.artillerias.forEach((ar) => {
                if (ar.getIdComponente() != seleccionadoArtilleria) {
                    //console.log(ar.getIdComponente())
                    ar.deseleccionar();
                }
            });
            if(this.artilleriaActual!= null)
            {
                this.camara.centerOn(this.artilleriaActual.x, this.artilleriaActual.y);
                if (this.artilleriaActual.getVida() == 0) {
                    this.camara.setVisible(false);
                } else {
                    this.camara.setVisible(true);
                }
               

            }
            else{
                this.camara.centerOn(this.localPlayer.torreta.x, this.localPlayer.torreta.y)
            }
           
          
            if(CONFIG.TOQUEAVION)
            {
                this.camara.centerOn(this.avionActual.x, this.avionActual.y);
            }
            
        }
        
        
        this.pausar.on("pointerup", async () => {
            if (this.pausar.text == "Pausar") {
                CONFIG.PAUSADO = true;
                this.pausar.setText("Reanudar");
                //this.PausarJuego();
            } else {
                this.pausar.setText("Pausar");
                CONFIG.PAUSADO = false;
                //this.ReanudarJuego();
                //this.PausarJuego();
            }
            this.PausarJuego();
            
        });  
              
        //controlo los compontentes vivios del jugador local
       if( this.perdioPartida()){
           //CONFIG.PAUSADO = true;
           //this.PausarJuego();

            console.log("se termino el juego");  
            
            this.finalizarPartida(this.localPlayer.idJugador);          
            this.notifyfinalizarPartida();
       };

          

       
    }
        
     
    


    public perdioPartida(): boolean {
        //controlo la cantidad de componenetes vivos
        let perdio = false; 
        let cantVivos = 0;
        //aviones
        this.localPlayer.aviones.forEach(
            (av) => { 
                if (av.getVida() > 0)
                cantVivos ++;
            }    
        ); 
        //si no hay aviones vivos y de la base no hay componentes en estado true
        if (
            (cantVivos == 0) || 
            //controlo la base
            !(this.localPlayer.depositoCombustible.getEstado() || this.localPlayer.depositoExplosivos.getEstado() || this.localPlayer.torreta.getEstado())
            )                        
        {
            perdio = true;            
        }
        return perdio;
    }

       


}
