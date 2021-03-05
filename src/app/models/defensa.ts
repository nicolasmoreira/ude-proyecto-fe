import { Componente } from "./componente";
import { Proyectil } from "./proyectil";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
import { Bala } from "./bala";

const TIPO_DEFENSA_TORRETA = "TORRETA";
const TIPO_DEFENSA_ARTILLERIA = "ARTILLERIA";

export class Defensa extends Componente implements Synchronizable {
    protected tipoDefensa: string;
    protected rangoDisparo: number;
    protected demoraDesplazamiento: number;
    protected municion: Proyectil;
    protected spriteLateral: string;
    protected idJugador: integer;
    protected bala: Bala;
    protected notifyServer: boolean;
    protected vivo: boolean;
    protected selectable: boolean;

    constructor(
        scene: Phaser.Scene,
        idComponente: integer,
        tipoComponente: string,
        ubicacionX: integer,
        ubicacionY: integer,
        rotacion: number,
        vida: integer,
        sprite: string,
        sonido: string,
        tipoDefensa: string,
        rangoDisparo: number,
        demoraDesplazamiento: number,
        municion: Proyectil,
        spriteLateral: string,
        idJugador: integer,
        notifyServer: boolean,
        selectable: boolean
    ) {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido);
        this.tipoDefensa = tipoDefensa;
        this.rangoDisparo = rangoDisparo;
        this.demoraDesplazamiento = demoraDesplazamiento;
        this.municion = municion;
        this.spriteLateral = spriteLateral;
        this.idJugador = idJugador;
        this.notifyServer = notifyServer;
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
        this.setCircle(200, -100, -100);
        this.vida = 5;
        this.vivo = true;
        this.selectable = selectable;
        this.bala = new Bala(this.scene, 2280, 1720, this.idComponente + 100, this.idJugador, this.notifyServer);
        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_TORRETA, this.updateLocalPosition);
    }

    public updateLocalPosition = (data): void => {
        if (this.idComponente == data.idComponente) {
            this.setX(data.ubicacionX);
            this.setY(data.ubicacionY);
            this.setRotation(data.rotacion);
            this.setEstado(data.vivo);
            //this.setVida(data.vida);
        }
    };

    public setVida(x: integer) {
        this.vida = x;
    }
    public setEstado(x: boolean) {
        this.vivo = x;
    }
    public recibirDanio() {
        this.vida = this.vida - 1;
        if (this.vida == 0) {
            this.vivo = false;
            this.x = 2720;
            this.y = 1720;
            //this.destroy();
            this.setActive(false);
        }
        console.log(this.vida);
    }
    public notifyPosition(): void {
        if (this.notifyServer) {
            WebSocketClient.notifyServer(GAME_EVENTS.MOVIMIENTO_TORRETA, {
                idComponente: this.idComponente,
                tipoComponente: this.tipoComponente,
                ubicacionX: this.x,
                ubicacionY: this.y,
                rotacion: this.rotation,
                vida: this.vida,
                sprite: this.sprite,
                sonido: this.sonido,
                tipoDefensa: this.tipoDefensa,
                rangoDisparo: this.rangoDisparo,
                demoraDesplazamiento: this.demoraDesplazamiento,
                municion: this.municion,
                spriteLateral: "ASDADASDAD",
                vivo: this.vivo,
            });
        }
    }

    preUpdate() {
        /* if (this.vivo == false) {
            this.destruir();
        }*/
        if (this.vivo) {
            var objectos = this.scene.physics.overlapCirc(this.x, this.y, 100, true, false);
            objectos.forEach((ob) => {
                if (ob.gameObject.name == "avion") {
                    if (ob.gameObject.altitudAlta == false && ob.gameObject.idJugador != this.idJugador) {
                        this.bala.disparoArtilleria(
                            this.x,
                            this.y,
                            ob.gameObject.x,
                            ob.gameObject.y,
                            ob.gameObject.rotation
                        );
                    }
                }
            });

            var objectos = this.scene.physics.overlapCirc(this.x, this.y, 20, true, false);
            objectos.forEach((ob) => {
                /*
                if (ob.gameObject.name == "bala") {
                    if (ob.gameObject.idJugador != this.idJugador && ob.gameObject.getAltitudAlta() == false) {
                        this.recibirDanio();
                        console.log("soy artilleria y me pegaron" + this.vida);
                        ob.gameObject.x = 2720;
                        ob.gameObject.y = 1720;
                        if (this.vida == 0) {
                            this.vivo = false;
                        }
                    }
                }*/
            });
        }
        this.notifyPosition();
    }

    public getIdJugador() {
        return this.idJugador;
    }

    public handleCollision(_event: Phaser.Physics.Matter.Events.CollisionStartEvent, bodyA: any, bodyB: any): void {}
}
