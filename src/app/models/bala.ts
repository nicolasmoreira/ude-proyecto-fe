import { CST } from "../../CST";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../common/events";
import CONFIG from "../common/config";
import { TIPO_AVION } from "./avion";
import { Sound } from "phaser";
export const TIPO_BALA = "BALA";

export class Bala extends Phaser.Physics.Arcade.Sprite implements Synchronizable {
    protected idJugador: integer;
    protected idComponente: integer;
    protected notifyServer: boolean;
    protected altitudAlta: boolean;
    protected rango: number;
    protected sonido: string;
    public impacto: boolean;
    public cadencia;
    public name = TIPO_BALA; //"bala";
    //public impacto: boolean;

    constructor(scene, x, y, idComponente, idJugador, notifyServer) {
        super(scene, x, y, CST.IMAGENES.BALA);
        this.idJugador = idJugador;
        this.idComponente = idComponente;
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, Phaser.Physics.Arcade.DYNAMIC_BODY);
        this.rango = 300;
        this.visible = false;
        this.active = false;
        this.notifyServer = notifyServer;
        this.setScale(0.3);
        this.setDepth(10);
        this.impacto = false;
        this.sonido = "disparar.mp3";
        this.cadencia=-1

        this.scene.sound.volume = CONFIG.SONIDO_VOLUMEN;
        this.scene.sound.add(this.sonido, { loop: false });

        // this.impacto = false;
        WebSocketClient.addObjecthandler(GAME_EVENTS.DISPARO_AVION, this.updateLocalPosition);
    }

    public setRango(t: number) {
        this.rango = t;
    }
    public setImpacto(x: boolean) {
        this.impacto = x;
    }
    public getImpacto() {
        return this.impacto;
    }
    public setCadencia(x:number){
        this.cadencia=x
    }

    public setAltitudAlta(a: boolean) {
        this.altitudAlta = a;
    }

    public disparoAvion(x, y, rotation, idJugador, altitudAlta) {
        let Jugador = idJugador;
        if (this.active == false) {
            this.idJugador = idJugador;
            this.altitudAlta = altitudAlta;
            this.rango = 450;
            this.body.reset(x, y);
            this.setActive(true);
            this.setVisible(true);
            this.setRotation(rotation);
            var desvio = Phaser.Math.Between(10, rotation - 10);
            desvio = desvio / 150;
            this.scene.physics.velocityFromRotation(rotation + desvio, 9 * CONFIG.FLY_SPEED, this.body.velocity);
            //this.scene.sound.play(this.sonido);
        }
    }

    public test(x, y) {
        this.x = x;
        this.y = y;
        console.log("porque no se va");
    }
    /*public setImpacto(x: boolean) {
        this.impacto = x;
    }*/
    public getAltitudAlta() {
        return this.altitudAlta;
    }
    public disparoArtilleria(x, y, xobj, yobj, rotation) {
        if (this.active == false && this.cadencia<0) {
            this.altitudAlta = false;
            this.body.reset(x, y);
            this.rango = 750;
            this.setActive(true);
            this.setVisible(true);
            this.setRotation(rotation);
            this.setCadencia(150)
            var desviox = Phaser.Math.Between(-50, 50);
            var desvioy = Phaser.Math.Between(-50, 50);
            //desvio=desvio
            this.scene.physics.moveTo(this, xobj + desviox, yobj + desvioy, 4.5 * CONFIG.FLY_SPEED);
           // this.scene.sound.play(this.sonido);
        }
    }
    preUpdate(time, delta) {
        this.rango = this.rango - delta;
        this.cadencia=this.cadencia-1

    
       
        /* if (this.impacto) {
            this.x = 2280;
            this.y = 1720;
            this.setActive(false);
            this.setVisible(false);
            this.setRango(0);
            this.impacto = false;
        }*/
        if (this.rango < 0) {
            this.x = 2280;
            this.y = 1720;
            if(this.cadencia<0)
                {
                    this.setActive(false);

                }
            
            this.setVisible(false);
            this.body.stop();

        }

        if (this.active == false) {
            this.scene.sound.play(this.sonido);
        }
        // console.log(this.body.onCollide);

        var objectos = this.scene.physics.overlapCirc(this.x, this.y, 5, true, false);
        objectos.forEach((ob) => {
            // if (ob.gameObject.name == "avion") {
            //console.log("vala hija deputa");
            if (ob.gameObject.idJugador != this.idJugador) {
                if (ob.gameObject.altitudAlta == this.altitudAlta && !ob.gameObject.morir) {
                    {
                       /* this.body.stop()
                        this.x=-5
                        this.y=-5*/
                    }
                    if (this.impacto) {
                        // console.log(this.impacto);
                        //this.body.reset(2780, 1240);
                        //this.setVisible(false);
                    }

                    //ob.gameObject.bajarVida(1);
                }
            }
            // }
        });

        this.notifyPosition();
    }

    public updateLocalPosition = (data): void => {
        if (this.idComponente == data.idComponente) {
            //console.log("entro");
            this.setX(data.ubicacionX);
            this.setY(data.ubicacionY);
            this.setVisible(data.visible);
            this.setActive(data.active);
            this.setRango(data.rango);
            this.setAltitudAlta(data.altitudAlta);
            this.setRotation(data.rotation);
            this.setImpacto(data.impacto);
            this.setCadencia(data.cadencia)
        }
    };

    public notifyPosition(): void {
        if (this.notifyServer) {
            WebSocketClient.notifyServer(GAME_EVENTS.DISPARO_AVION, {
                idComponente: this.idComponente,
                idJugador: this.idJugador,
                ubicacionX: this.x,
                ubicacionY: this.y,
                visible: this.visible,
                active: this.active,
                rango: this.rango,
                altitudAlta: this.altitudAlta,
                rotation: this.rotation,
                impacto: this.impacto,
                cadencia:this.cadencia
            });
        }
    }
}
