import CONFIG from "../common/config";
import { CST } from "../../CST";
import { Componente } from "./componente";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../common/events";
import { Juego } from "../../main";
import { TIPO_AVION } from "./avion";

export const TIPO_PROVISION_COMBUSTIBLE = "COMBUSTIBLE";
export const TIPO_PROVISION_EXPLOSIVOS = "EXPLOSIVOS";
export class Provision extends Componente implements Synchronizable {
    protected tipoProvision: string;
    protected cantProvision: number;
    protected selectable: boolean;
    protected notifyServer: boolean;
    protected idJugador: number;
    protected vivo: boolean;
    protected spriteLateral;
    protected tiempoShift: number;
    public recibiBomba: boolean;
    public memiran
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;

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
        tipoProvision: string,
        cantProvision: number,
        idJugador: integer,
        notifyServer: boolean,
        selectable: boolean,
        spriteLateral,
        frame?: number
    ) {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido);
        this.tipoProvision = tipoProvision;
        this.cantProvision = cantProvision;
        this.idJugador = idJugador;
        this.vivo = this.vida > 0; // true;
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
        this.notifyServer = notifyServer;
        this.selectable = selectable;
        this.memiran=false
        this.tiempoShift = 0;
        this.visible = selectable;
        this.recibiBomba = false;
        this.cursorKeys = this.scene.input.keyboard.createCursorKeys();
        if (this.tipoProvision == "COMBUSTIBLE") {
            this.spriteLateral = this.scene.add
                .sprite(this.x, 800, CST.IMAGENES.COMBUSTIBLELATERAL)
                .setDepth(10)
                .setScale(0.5);
        } else {
            this.spriteLateral = this.scene.add
                .sprite(this.x, 800, CST.IMAGENES.EXPLOSIVOLATERAL)
                .setDepth(10)
                .setScale(0.5);
        }
        WebSocketClient.addObjecthandler(GAME_EVENTS.DESTRUCCION_PROVISION, this.updateLocalPosition);
    }

    public setEstado(x: boolean) {
        this.vivo = x;
        // if (!this.vivo) //si no esta vivo destruye el sprite
        //     this.destruir();
    }
    public setBomba(x: boolean) {
        this.recibiBomba = x;
    }
    public getCantidadProvidion() {
        return this.cantProvision;
    }

    public getIdJugador() {
        return this.idJugador;
    }
    public getEstado() {
        return this.vivo;
    }
    public setVida(x: number) {
        this.vida = x;
    }

    public getVida() {
        return this.vida;
    }

    preUpdate(time, delta) {
        this.memiran=false
        if (this.visible) {
            this.spriteLateral.setVisible(true);
        } else {
            this.spriteLateral.setVisible(false);
        }
        if (!this.vivo) {
            this.destruir();
        }
        // if (this.vida > 0){
        var objectos = this.scene.physics.overlapCirc(this.x, this.y, 30, true, false);
        objectos.forEach((ob) => {
            if (this.selectable) {
                //verificar esto
                if (ob.gameObject.tipoComponente == TIPO_AVION && ob.gameObject.idJugador != this.idJugador) {
                    if (ob.gameObject.tieneBomba == true) {
                        //if(CONFIG.TOQUESHIFT)//esta no anda
                        {
                            if (ob.gameObject.toqueShift) {
                                this.setBomba(true);
                                this.setVida(0);
                                //console.log("tire bomba");
                                ob.gameObject.setTieneBomba(false); //esta no anda
                                this.setVida(0);
                                this.setEstado(false);
                                this.destruir(); //lo pongo aca porque el notify hace un llamado circular
                                //console.log("mi vida provision " + this.vida);
                                //console.log("mi estado provision " + this.getEstado());
                            }
                        }
                    }
                }
            }
        });

        // if (!this.vivo) {
        //     this.destruir();
        // }
        this.notifyPosition(); // descomentar una vez solucionado el websocket
        //}
    }

    public cambiarTextura(x: string) {
        this.setTexture(x);
    }
    public destruir() {
        // console.log("fui destruido");
        if (this.tipoProvision == TIPO_PROVISION_EXPLOSIVOS) {
            this.vida = 0;
            this.vivo = false;
            this.setTexture(this.sprite, 4);
            //console.log("cambie textura de explosivo");
            this.spriteLateral.setVisible(false);
            this.scene.add.sprite(this.x, 800, this.sprite, 4).setScale(0.9);
        } else {
            this.setTexture(this.sprite, 1);
            this.spriteLateral.setVisible(false);
            this.scene.add.sprite(this.x, 800, this.sprite, 1).setScale(0.9);
        }
    }

    public updateLocalPosition = (data): void => {
        if (this.idComponente == data.idComponente) {
            //console.log("entrooooo");
            this.setX(data.ubicacionX);
            this.setY(data.ubicacionY);
            this.setVida(data.vida);
            this.setEstado(data.vivo);
            this.setBomba(data.recibiBomba);
        }
    };
    public notifyPosition(): void {
        if (this.notifyServer) {
            WebSocketClient.notifyServer(GAME_EVENTS.DESTRUCCION_PROVISION, {
                idJugador: this.idJugador,
                idComponente: this.idComponente,
                tipoComponente: this.tipoComponente,
                tipoProvision: this.tipoProvision,
                ubicacionX: this.x,
                ubicacionY: this.y,
                rotacion: this.rotation,
                vida: this.vida,
                sprite: this.sprite,
                sonido: this.sonido,
                vivo: this.vivo,
                recibiBomba: this.recibiBomba,
            });
        }
    }
}
