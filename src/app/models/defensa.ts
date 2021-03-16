import { Componente } from "./componente";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
import { Bala, TIPO_BALA } from "./bala";
import CONFIG from "../common/config";
import { TIPO_AVION } from "./avion";
import { GameObjects } from "phaser";
import { CST } from "../../CST";

export const TIPO_DEFENSA_TORRETA = "TORRETA";
export const TIPO_DEFENSA_ARTILLERIA = "ARTILLERIA";

export class Defensa extends Componente implements Synchronizable {
    public tipoDefensa: string;
    protected rangoDisparo: number;
    protected demoraDesplazamiento: number;
    protected spriteLateral: string;
    protected idJugador: integer;
    protected bala: Bala;
    protected notifyServer: boolean;
    protected vivo: boolean;
    protected selectable: boolean;
    protected enfocado: boolean;
    public fotoLateral: GameObjects.Sprite;
    public recibiBomba: boolean;
    public morir: boolean;
    public memiran: boolean;
    clic: Phaser.Sound.BaseSound;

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
        frame,
        tipoDefensa: string,
        rangoDisparo: number,
        demoraDesplazamiento: number,
        spriteLateral: string,
        idJugador: integer,
        notifyServer: boolean,
        selectable: boolean,
    ) {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido, frame);
        this.tipoDefensa = tipoDefensa;
        this.rangoDisparo = rangoDisparo;
        this.demoraDesplazamiento = demoraDesplazamiento;
        this.spriteLateral = spriteLateral;
        this.idJugador = idJugador;
        this.morir = false;
        this.clic=this.scene.sound.add(CST.AUDIO.CLICK)
        this.memiran = false;
        this.notifyServer = notifyServer;
        this.recibiBomba = false;
        this.scene.add.existing(this);
        this.setDepth(1)

        if (this.idJugador == 1) {
            if (this.tipoDefensa == TIPO_DEFENSA_ARTILLERIA) {
                this.fotoLateral = this.scene.add
                    .sprite(this.x, 800, "artilleria")
                    .setDepth(10)
                    .setScale(0.2)
                    .setFlipX(true);
            } else {
                this.fotoLateral = this.scene.add
                    .sprite(this.x, 800, "torreta", 4)
                    .setDepth(10)
                    .setFlipX(true)
                    .setScale(0.5);
            }
        }
        if (this.idJugador == 2) {
            if (this.tipoDefensa == TIPO_DEFENSA_ARTILLERIA) {
                this.fotoLateral = this.scene.add.sprite(this.x, 800, "artilleria").setDepth(10).setScale(0.2);
            } else {
                this.fotoLateral = this.scene.add.sprite(this.x, 800, "torreta", 4).setDepth(10).setScale(0.5);
            }
        }

        this.scene.physics.world.enableBody(this, 0);
        this.setInteractive();
        this.enfocado = false;
        this.setCircle(70, 20, 20);
        this.vida = vida; //5;
        this.vivo = this.vida > 0; //true;
        if (this.idJugador == 1) {
            this.flipX = true;
        }
        this.selectable = selectable;
        this.bala = new Bala(
            this.scene,
            2280,
            1720,
            this.idComponente + 100,
            this.idJugador,
            this.notifyServer
        ).setScale(0.12);
        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_TORRETA, this.updateLocalPosition);
        this.visible = selectable;
    }

    public updateLocalPosition = (data): void => {
        if (this.idComponente == data.idComponente) {
            this.setX(data.ubicacionX);
            this.setY(data.ubicacionY);
            this.setRotation(data.rotacion);
            this.setVida(this.vida);
            this.setEstado(data.vivo);
            this.setBomba(data.recibiBomba);
            this.setMorir(data.morir);
        }
    };

    public setVida(x: integer) {
        this.vida = x;
    }
    public setMorir(x: boolean) {
        this.morir = x;
    }
    public setBomba(x: boolean) {
        this.recibiBomba = x;
    }
    public setEstado(x: boolean) {
        this.vivo = x;
    }
    public getEstado() {
        return this.vivo;
    }
    public setEnfocado(x: boolean) {
        this.enfocado = x;
    }
    public destruir() {
        if (this.tipoDefensa == TIPO_DEFENSA_TORRETA) {
            console.log("me hago para siempre destruir torreta")
            this.vida = 0;
            this.vivo = false;
            this.setTexture(this.sprite, 0);
            this.fotoLateral.setVisible(false);
            this.scene.add.sprite(this.x, 800, this.sprite, 0).setScale(0.3);
            this.setBomba(false);
        } else {
            console.log("me hago para siempre destruir artilleria")
            this.vida = 0;
            this.vivo = false;
            this.setTexture(this.sprite, 8);
            this.fotoLateral.setVisible(false);
            this.fotoLateral.destroy();
            this.scene.add.sprite(this.x, 800, this.sprite, 8).setScale(0.2).setDepth(1);
        }
    }
    public destruirSprite() {
        if (this.tipoDefensa == TIPO_DEFENSA_TORRETA) {
            this.setTexture(this.sprite, 0);
            this.fotoLateral.setTexture(this.sprite, 0);
        } else {
            this.setTexture(this.sprite, 8);
            this.fotoLateral.setTexture(this.sprite, 8);
        }
    }
    public deseleccionar() {
        if (this.enfocado) {
            this.enfocado = false;
        }
    }
    public getIdComponente() {
        return this.idComponente;
    }
    public getVida() {
        return this.vida;
    }
    public recibirDanio() {
        this.vida = this.vida - 1;
        if (this.vida == 0) {
            this.vivo = false;
            this.setActive(false);
        }
    }

    public notifyPosition(): void {
        if (this.notifyServer) {
            WebSocketClient.notifyServer(GAME_EVENTS.MOVIMIENTO_TORRETA, {
                idJugador: this.idJugador,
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
                spriteLateral: "",
                vivo: this.vivo,
                recibiBomba: this.recibiBomba,
                morir: this.morir,
            });
        }
    }

    create() {}
    preUpdate() {
        this.memiran = false;
        this.calcularNOVision();
        if (this.vida > 0) {
            if (CONFIG.DEMORAMOVER > -2) {
                CONFIG.DEMORAMOVER = CONFIG.DEMORAMOVER - 1;
            } else {
                if (this.selectable) {
                    this.setVisible(true);
                }
            }

            if (this.visible) {
                this.fotoLateral.setVisible(true);
            } else {
                this.fotoLateral.setVisible(false);
            }

            if (!this.vivo) this.destruirSprite();

            this.on("pointerdown", function seleccionar() {
                if (this.selectable || !this.enfocado) {
                    CONFIG.PERMISOPARAMOVERSE = true;
                    let toque =false
                    CONFIG.ARTILLERIA_ENFOCADA = this.idComponente;
                    CONFIG.QUIEROMOVER = false;
                    CONFIG.TOQUEAVION = false;
                    //if(!this.clic.isPlaying){
                       // this.scene.sound.play(CST.AUDIO.CLICK);
                   // }
                    
                   
                    CONFIG.TOQUEARTILLERIA = true;
                    
                } else {
                }
            });
            if (CONFIG.ARTILLERIA_ENFOCADA == this.idComponente && this.enfocado) {
                this.scene.input.on(
                    "pointerdown",
                    function (pointer) {
                        var target = new Phaser.Math.Vector2();
                        target.x = pointer.x;
                        target.y = pointer.y;
                        if (CONFIG.ARTILLERIA_ENFOCADA == this.idComponente && this.enfocado) {
                            CONFIG.QUIEROMOVER = true;
                        }
                        if (this.enfocado && CONFIG.QUIEROMOVER && !CONFIG.TOQUEAVION) {
                            {
                                var objectos = this.scene.physics.overlapCirc(this.x, this.y, 165, true, false);
                                objectos.forEach((ob) => {
                                    if (
                                        ob.gameObject.name == TIPO_AVION &&
                                        this.selectable &&
                                        ob.gameObject.idJugador != this.idJugador &&
                                        ob.gameObject.vida > 0
                                    ) {
                                        CONFIG.PERMISOPARAMOVERSE = false;
                                    }
                                });
                            }
                            if (CONFIG.PERMISOPARAMOVERSE) {
                                
                                if (this.idJugador == 1) {
                                    if (target.x < 640 && CONFIG.DEMORAMOVER < 0 && target.x > 250 && target.y<740) {
                                        CONFIG.DEMORAMOVER = 1600;
                                        this.setVisible(false);
                                        this.body.reset(target.x, target.y);
                                    }
                                } else {
                                    if (
                                        target.x > 640 &&
                                        target.y<740&&
                                        !CONFIG.TOQUEAVION &&
                                        CONFIG.DEMORAMOVER < 0 &&
                                        target.x < 1030
                                    ) {
                                        CONFIG.DEMORAMOVER = 1600;
                                        this.setVisible(false);
                                        this.body.reset(target.x, target.y);
                                    }
                                }
                            }
                        }
                    },
                    this
                );
            }
            if (this.vivo && this.visible) {
                var objectos = this.scene.physics.overlapCirc(this.x, this.y, 100, true, false);
                objectos.forEach((ob) => {
                    if (ob.gameObject.name == TIPO_AVION && this.selectable) {
                        this.visible = true;
                        if (ob.gameObject.altitudAlta == false && ob.gameObject.idJugador != this.idJugador) {
                            if (ob.gameObject.vida > 0) {
                                if (this.vida > 0) {
                                    this.bala.disparoArtilleria(
                                        this.x,
                                        this.y,
                                        ob.gameObject.x,
                                        ob.gameObject.y,
                                        ob.gameObject.rotation
                                    );
                                }
                            }
                        }
                    }
                });

                var objectos = this.scene.physics.overlapCirc(this.x, this.y, 45, true, false);
                objectos.forEach((ob) => {
                    if (ob.gameObject.name == TIPO_AVION && this.selectable) {
                        if (ob.gameObject.altitudAlta == false && ob.gameObject.idJugador != this.idJugador) {
                            if (ob.gameObject.tieneBomba) {
                                if (ob.gameObject.toqueShift) {
                                    if (this.tipoDefensa == TIPO_DEFENSA_ARTILLERIA) {
                                        this.scene.sound.play(CST.AUDIO.BOMBA);
                                        this.setBomba(true);
                                        this.setVida(0);
                                        this.setEstado(false);
                                    }
                                    if (this.tipoDefensa == TIPO_DEFENSA_TORRETA) {
                                        this.scene.sound.play(CST.AUDIO.BOMBA);
                                        this.setEstado(false);
                                        this.setBomba(true);
                                        this.setVida(0);
                                        this.notifyPosition();
                                    }
                                }
                            }
                        }
                    }
                });
            }

            if (!this.morir) {
                this.calcularVision();
            }
        } else {
            this.setVida(0);
            if (!this.morir) {
                this.destruir();
                this.setMorir(true);
            }
        }

        this.notifyPosition();
    }

    public getIdJugador() {
        return this.idJugador;
    }

    public calcularVision(): void {
        let cercanos = this.scene.physics.overlapCirc(this.x, this.y, 100, true, true);

        cercanos.forEach((obc) => {
            if (
                "visible" in obc.gameObject &&
                "selectable" in obc.gameObject &&
                "idJugador" in obc.gameObject &&
                obc.gameObject.selectable === false &&
                this.idJugador !== obc.gameObject.idJugador
            ) {
                obc.gameObject.setVisible(true);
            }
        });
    }
    public calcularNOVision(): void {
        let todos = this.scene.physics.overlapRect(0, 0, 1280, 851, true, true);
        if (this.tipoDefensa == "TORRETA") {
            todos.forEach((ob) => {
                if (
                    "visible" in ob.gameObject &&
                    "selectable" in ob.gameObject &&
                    "idJugador" in ob.gameObject &&
                    ob.gameObject.selectable === false &&
                    this.idJugador !== ob.gameObject.idJugador &&
                    ob.gameObject.memiran == false
                ) {
                    ob.gameObject.setVisible(false);
                }

                if (ob.gameObject.impacto == true /* && ob.gameObject.memiran==false*/) {
                    ob.gameObject.setVisible(false);
                }
            });
        }
    }
}
