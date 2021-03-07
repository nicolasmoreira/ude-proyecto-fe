import { CST } from "../../CST";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../common/events";
import CONFIG from "../common/config";
export const TIPO_BALA = "BALA";

export class Bala extends Phaser.Physics.Arcade.Sprite implements Synchronizable, Colisionable {
    protected idJugador: integer;
    protected idComponente: integer;
    protected notifyServer: boolean;
    protected altitudAlta: boolean;
    protected tiempo: number;
    public name = TIPO_BALA; //"bala";
    //public impacto: boolean;

    constructor(scene, x, y, idComponente, idJugador, notifyServer) {
        super(scene, x, y, CST.IMAGENES.PROYECTIL);
        this.idJugador = idJugador;
        this.idComponente = idComponente;
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, Phaser.Physics.Arcade.DYNAMIC_BODY);
        this.tiempo = 300;
        this.visible = false;
        this.active = false;
        this.notifyServer = notifyServer;
        this.setScale(0.3);
        this.setDepth(10);
        // this.impacto = false;
        WebSocketClient.addObjecthandler(GAME_EVENTS.DISPARO_AVION, this.updateLocalPosition);
    }

    public setTiempo(t: number) {
        this.tiempo = t;
    }

    /*public setPosition(x:number,y:number)
    {
        this.x=
    }*/
    public setAltitudAlta(a: boolean) {
        this.altitudAlta = a;
    }

    public disparoAvion(x, y, rotation, idJugador, altitudAlta) {
        let Jugador = idJugador;
        if (this.active == false) {
            this.idJugador = idJugador;
            this.altitudAlta = altitudAlta;
            this.tiempo = 450;
            this.body.reset(x, y);
            this.setActive(true);
            this.setVisible(true);
            this.setRotation(rotation);
            var desvio = Phaser.Math.Between(10, rotation - 10);
            desvio = desvio / 150;
            this.scene.physics.velocityFromRotation(rotation + desvio, 9 * CONFIG.FLY_SPEED, this.body.velocity);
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
        if (this.active == false) {
            this.altitudAlta = false;
            this.body.reset(x, y);
            this.tiempo = 750;
            this.setActive(true);
            this.setVisible(true);
            if (CONFIG.PAUSADO) {
                this.setVisible(false);
            }
            this.setRotation(rotation);
            var desvio = Phaser.Math.Between(-30, 30);
            //desvio=desvio
            this.scene.physics.moveTo(this, xobj + desvio, yobj + desvio, 4 * CONFIG.FLY_SPEED);
        }
    }
    preUpdate(time, delta) {
        this.tiempo = this.tiempo - delta;
        /*if (this.impacto) {
            this.x = 2280;
            this.y = 1720;
            this.setActive(false);
            this.setVisible(false);
        }*/
        if (this.tiempo < 0) {
            this.x = 2280;
            this.y = 1720;
            this.setActive(false);
            this.setVisible(false);
        }

        /*var objectos = this.scene.physics.overlapCirc(this.x, this.y, 1, true, false);
        objectos.forEach((ob) => {
            if (ob.gameObject.name == "avion") {
                if (ob.gameObject.idJugador != this.idJugador) {
                    if (ob.gameObject.altitudAlta == this.altitudAlta) {
                        this.x = 2780;
                        this.y = 1240;
                        ob.gameObject.bajarVida(1);
                    }
                }
            }
        });*/

        this.notifyPosition();
    }

    public updateLocalPosition = (data): void => {
        if (this.idComponente == data.idComponente) {
            //console.log("entro");
            this.setX(data.ubicacionX);
            this.setY(data.ubicacionY);
            this.setVisible(data.visible);
            this.setActive(data.active);
            this.setTiempo(data.tiempo);
            this.setAltitudAlta(data.altitudAlta);
            this.setRotation(data.rotation);
            // this.setImpacto(data.impacto);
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
                tiempo: this.tiempo,
                altitudAlta: this.altitudAlta,
                rotation: this.rotation,
                // impacto: this.impacto,
            });
        }
    }

    public handleCollision(_event: Phaser.Physics.Matter.Events.CollisionStartEvent, bodyA: any, bodyB: any): void {}
}
