import CONFIG from "../common/config";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
import { Componente } from "./componente";
import { Game, GameObjects, Scene } from "phaser";
import { Bala } from "./bala";
import { TIPO_BALA } from "./bala";
import { TIPO_PROVISION_COMBUSTIBLE, TIPO_PROVISION_EXPLOSIVOS } from "./provision";
import { CST } from "../../CST";
import { TIPO_DEFENSA_ARTILLERIA, TIPO_DEFENSA_TORRETA } from "./defensa";
export const TIPO_AVION = "AVION";

export class Avion extends Componente implements Synchronizable {
    private altitudAlta: boolean;
    public tieneBomba: boolean;
    public barraCombustible: number;
    private rangoDisparo: number;
    private enfocado: boolean;
    private idJugador: integer;
    private notifyServer: boolean;
    private selectable: boolean;
    private spriteLateral: Phaser.GameObjects.Sprite;
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;
    private semueve: boolean;
    public name = this.tipoComponente;
    public imunidad: number;
    private bala: Bala;
    private vivo: Boolean;
    public fotoLateral: GameObjects.Sprite;
    public toqueShift: boolean;
    protected morir: boolean;
    protected bomba: GameObjects.Sprite;
    public memiran: boolean;
    public meChocaste: boolean;
    public teVi:boolean
    espera: number

    constructor(
        scene: Phaser.Scene,
        idComponente: integer,
        tipoComponente: string,
        ubicacionX: integer,
        ubicacionY: integer,
        rotacion: number,
        vida: integer,
        sprite: string,
        frame: number,
        sonido: string,
        barraCombustible: number,
        altitudAlta: boolean,
        tieneBomba: boolean,
        enfocado: boolean,
        idJugador: integer,
        notifyServer: boolean,
        selectable: boolean,
    ) {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido, frame);
        this.altitudAlta = altitudAlta;
        this.barraCombustible = barraCombustible;
        this.tieneBomba = tieneBomba;
        this.vida = vida;
        this.enfocado = enfocado;
        this.idComponente = idComponente;
        this.idJugador = idJugador;
        this.notifyServer = notifyServer;
        this.selectable = selectable;
        this.scene.sys.updateList.add(this);
        this.scene.sys.displayList.add(this);
        this.espera=-1
        this.setData("speed", 200);
        //this.setDepth(1);
        this.vivo = true;
        this.memiran = false;
        this.toqueShift = false;
        this.morir = false;
        this.teVi=false

        this.imunidad = 0;
        this.meChocaste = false;
        this.cursorKeys = this.scene.input.keyboard.createCursorKeys();
        this.scene.add.existing(this);
        
        this.scene.physics.world.enableBody(this, Phaser.Physics.Arcade.DYNAMIC_BODY);
        
        //this.body.setCircle(300)
        this.bala = new Bala(
            this.scene,
            2280,
            1720,
            this.idComponente + 100,
            this.idJugador,
            this.notifyServer
        ).setScale(0.07);
        this.setDepth(0)
        if(this.idJugador==2)
        {
            this.setAngle(180);
        }
    
        if (sprite.toLowerCase().indexOf("rojo") !== -1) {
            this.fotoLateral = this.scene.add.sprite(this.x, 765, CST.IMAGENES.AVIONLATERAL).setScale(0.2).setDepth(5);
        } else {
            this.fotoLateral = this.scene.add.sprite(this.x, 765, CST.IMAGENES.AVIONLATERAL2).setScale(0.2).setDepth(5);
            
            
        }
        this.bomba = this.scene.add
            .sprite(this.x, this.y - 3, CST.IMAGENES.BOMBA)
            .setDepth(-1)
            .setScale(0.1);
        this.setCollideWorldBounds(true, 1, 1);
        this.semueve = false;
        this.visible = selectable;
        this.setDepth(5)
        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_AVION, this.updateLocalPosition);
    }

    public getIdComponente() {
        return this.idComponente;
    }

    public setTeVi(x:boolean)
    {

        this.teVi=x
    }
 
    public setShift(x: boolean) {
        this.toqueShift = x;
    }
    public destruirAvion() {
        console.log("me hago para siempre destruiravion")
        this.setTexture(this.sprite, 2).setDepth(0);
        this.fotoLateral.setVisible(false);
        this.scene.add.sprite(this.x, 820, this.sprite, 2).setScale(0.2).setDepth(5);
        this.bomba.setVisible(false);
    }

    public bajarVida(x: number) {
        this.vida = this.vida - x;
        if (this.vida == 0) {
            this.vivo = false;
            this.destruirAvion();
            this.vida = this.vida - 1;
        }
    }

    public setVida(x: number) {
        this.vida = x;
        if (this.vida == 0) {
            this.destruirAvion();
            this.vida = this.vida - 1;
        }
    }

    public getVida() {
        return this.vida;
    }

    public setSeMueve(x: boolean) {
        this.semueve = x;
    }

    public getBarraCombustible() {
        return this.barraCombustible;
    }

    public setBarraCombustible(x: number) {
        this.barraCombustible = x;
    }

    public setAltitudAlta(altitudAlta: boolean) {
        this.altitudAlta = altitudAlta;
    }

    public sinNafta() {
        if (this.barraCombustible < 0) return true;
    }

    public getAltitudAlta() {
        return this.altitudAlta;
    }

    public getEnfocado() {
        return this.enfocado;
    }

    public setEnfocado(x: boolean) {
        this.enfocado = x;
    }

    public getSelectable() {
        return this.selectable;
    }

    public getNotifyServer() {
        return this.notifyServer;
    }

    public destruir() {
        if (this.vida < 0 || this.vida == 0) {
            this.vida = 0;
            return true;
        }
    }

    public getTieneBomba() {
        return this.tieneBomba;
    }

    public setTieneBomba(tieneBomba: boolean) {
        this.tieneBomba = tieneBomba;
    }

    public getRotation() {
        return this.rotation;
    }

    public getIdJugador() {
        return this.idJugador;
    }

    disparar(x, y, rotation) {
        this.bala.disparoAvion(x, y, rotation, this.idJugador, this.altitudAlta);
    }


    preUpdate(time, delta) {
        if(this.espera>0)
        {
            
            this.espera=this.espera-1
        }
        else
        {
            if(this.espera==0 && !this.morir)
            {
                console.log("me hago para siempre ser vida")
                this.setVida(0);
            }
        }


        

        if (this.meChocaste) {
            this.setVida(0);
        }
        this.memiran = false;
        if (!this.semueve) {
            this.setDepth(1);
        } else {
            //this.setDepth(2);
        }

        if (this.visible && this.vida > 0) {
            this.fotoLateral.visible = true;
            this.bomba.visible = true;
        } else {
            this.fotoLateral.visible = false;
            this.bomba.visible = false;
        }
        if (this.rotation > -1.57 && this.rotation < 1.57) {
            this.fotoLateral.setFlipX(false);
        } else {
            this.fotoLateral.setFlipX(true);
        }
        if (this.altitudAlta) {
            this.fotoLateral.y = 765;
        } else {
            this.fotoLateral.y = 775;
        }

        this.fotoLateral.setX(this.x);

        this.imunidad = this.imunidad - 1;
        if (this.vida > 0 && this.barraCombustible > 0 && this.vivo) {
            if (this.tieneBomba) {
                this.bomba.setDepth(3);
                this.bomba.x = this.x;
                this.bomba.y = 785;
            } else {
                this.bomba.setDepth(-1);
            }

            if (this.semueve == true) {
                if (this.altitudAlta == false) {
                    if (this.tieneBomba) {
                        this.scene.physics.velocityFromRotation(
                            this.rotation,
                            1 * CONFIG.FLY_SPEED,
                            this.body.velocity
                        );
                        this.barraCombustible = this.barraCombustible - 0.0277;
                        this.setScale(0.3 * CONFIG.SPRITE_SIZE);
                        //this.setDepth(2)
                    } else {
                        this.scene.physics.velocityFromRotation(
                            this.rotation,
                            2 * CONFIG.FLY_SPEED,
                            this.body.velocity
                        );
                        this.barraCombustible = this.barraCombustible - 0.01388;
                        this.setScale(0.3 * CONFIG.SPRITE_SIZE);
                        //this.setDepth(3)
                    }
                } else {
                    if (this.tieneBomba == false) {
                        this.scene.physics.velocityFromRotation(
                            this.rotation,
                            1 * CONFIG.FLY_SPEED,
                            this.body.velocity
                        );
                        this.barraCombustible = this.barraCombustible - 0.0277;
                        this.setScale(0.5 * CONFIG.SPRITE_SIZE);
                    }
                }
            }
            this.on("pointerdown", function seleccionar() {
                CONFIG.TOQUEAVION = true;
                CONFIG.AVION_ENFOCADO = this.idComponente;
                CONFIG.QUIEROMOVER = false;
                this.semueve = true;
            });
            if (CONFIG.AVION_ENFOCADO == this.idComponente && this.enfocado) {
                if (this.cursorKeys.left.isDown) {
                    this.semueve = true;
                    this.setDepth(2)
                    if (this.altitudAlta == true) {
                        this.setAngularVelocity(-CONFIG.FLY_SPEED);
                    } else {
                        this.setAngularVelocity(-2 * CONFIG.FLY_SPEED);
                    }
                }
                if (this.cursorKeys.right.isDown) {
                    this.semueve = true;
                    this.setDepth(2)
                    if (this.altitudAlta == true) {
                        this.setAngularVelocity(1 * CONFIG.FLY_SPEED);
                    } else {
                        this.setAngularVelocity(2 * CONFIG.FLY_SPEED);
                    }
                }
                if (this.cursorKeys.up.isDown) {
                    if (this.tieneBomba == false) {
                        this.semueve = true;
                        this.altitudAlta = true;
                        this.setDepth(3);
                    }
                }
                if (this.cursorKeys.down.isDown) {
                    this.semueve = true;
                    this.altitudAlta = false;
                    this.setDepth(2);
                }
                if (this.cursorKeys.left.isUp && this.cursorKeys.right.isUp) {
                    this.setAngularVelocity(0);
                }
                if (this.scene.input.keyboard.checkDown(this.cursorKeys.space, 100)) {
                    if (this.selectable) {
                        this.disparar(this.x, this.y, this.rotation);
                    } else {
                        this.disparar(500, 500, this.rotation);
                    }
                }

                if (this.scene.input.keyboard.checkDown(this.cursorKeys.shift, 100)) {
                    this.setShift(true);
                } else {
                    this.setShift(false);
                }
            } else {
                if (this.enfocado == false && this.semueve) {
                   // console.log("entre acaa")
                    this.setAngularVelocity(45);
                    this.scene.physics.velocityFromRotation(this.rotation, 20, this.body.velocity);
                }
            }
            this.notifyPosition();

            
            var objectos = this.scene.physics.overlapCirc(this.x, this.y, 10, true, false); //lo cambie de 15
            objectos.forEach((ob) => {
                if (this.selectable) {
                    if (ob.gameObject.name == TIPO_AVION && ob.gameObject.idJugador != this.idJugador) {
                        if (ob.gameObject.altitudAlta == this.altitudAlta && ob.gameObject.vida > 0) {
                            this.teVi=true
                            if(this.teVi)
                            {
                               // console.log("yo vi al jugador "+ob.gameObject.idJugador)
                            }
                            if (this.semueve && ob.gameObject.semueve) {
                               // console.log("el avion "+this.idJugador+" fue destruido")
                                //console.log("yo lo vi?",this.teVi)
                              //  console.log("el me vio?",ob.gameObject.teVi)
                                if(ob.gameObject.teVi &&this.teVi)
                                {console.log("me hago para siempre overlap")
                                    if(this.espera==-1)
                                    {
                                        this.espera=5
                                    }
                                  
                                   
                                    if(this.espera>0)
                                    {
                                        
                                       // console.log(this.espera)
                                    }
                                    else
                                    {
                                       // this.setVida(0);

                                    }
                                    //this.scene.tweens.add({targets:this,delay:999999,ease:this.setVida(0),onStart:console.log("HORA DE CHOCAR")});
                                    
                                  //  this.setVida(0);
                                }
                                
                            }
                        }
                    }
                    if (ob.gameObject.name == TIPO_BALA) {
                        if (ob.gameObject.idJugador != this.idJugador) {
                            if (ob.gameObject.altitudAlta == this.altitudAlta && this.semueve) {
                                if (this.imunidad < 0) {
                                    this.bajarVida(1);
                                    ob.gameObject.setImpacto(true);
                                    this.imunidad = 20;
                                    ob.gameObject.x = 2720;
                                    ob.gameObject.y = 1720;
                                }
                            }
                        }
                    }

                    if (ob.gameObject.tipoProvision == TIPO_PROVISION_COMBUSTIBLE && this.altitudAlta == false) {
                        if (ob.gameObject.getIdJugador() == this.idJugador) {
                            if (ob.gameObject.getEstado()) {
                                this.setBarraCombustible(120);
                            }
                        } else {
                            if (this.tieneBomba) {
                                if (ob.gameObject.recibiBomba && !CONFIG.EXPLOTECOMBUSTIBLE) {
                                    this.tieneBomba = false;
                                    this.scene.sound.play(CST.AUDIO.BOMBA);
                                    CONFIG.EXPLOTECOMBUSTIBLE = true;
                                }
                            }
                        }
                    }
                    if (ob.gameObject.tipoProvision == TIPO_PROVISION_EXPLOSIVOS && this.altitudAlta == false) {
                        if (ob.gameObject.getIdJugador() == this.idJugador) {
                            if (ob.gameObject.getEstado()) {
                                if (this.toqueShift) {
                                    this.tieneBomba = true;
                                }
                            }
                        } else {
                            if (this.tieneBomba) {
                                if (ob.gameObject.recibiBomba && !CONFIG.EXPLOTEMUNICION) {
                                    this.tieneBomba = false;
                                    this.scene.sound.play(CST.AUDIO.BOMBA);
                                    CONFIG.EXPLOTEMUNICION = true;
                                }
                            }
                        }
                    }

                    if (
                        ob.gameObject.tipoDefensa == TIPO_DEFENSA_TORRETA &&
                        this.idJugador != ob.gameObject.idJugador
                    ) {
                        if (ob.gameObject.recibiBomba && !CONFIG.EXPLOTOTORRETA) {
                            this.tieneBomba = false;
                            this.scene.sound.play(CST.AUDIO.BOMBA);
                            CONFIG.EXPLOTOTORRETA = true;
                        }
                    }
                }
            });

            var objectos = this.scene.physics.overlapCirc(this.x, this.y, 10, true, true);
            objectos.forEach((ob) => {
                if (ob.gameObject.idJugador != this.idJugador)
                    if (ob.gameObject.tipoDefensa == TIPO_DEFENSA_ARTILLERIA) {
                        if (ob.gameObject.recibiBomba && !ob.gameObject.morir) {
                            this.tieneBomba = false;
                            this.scene.sound.play(CST.AUDIO.BOMBA);
                        }
                    }
            });
        } else {
            this.fotoLateral.setVisible(false);
            this.vivo = false;
            this.body.stop();
            if (!this.morir) {
                this.destruirAvion();
                this.morir = true;
            }
            this.notifyPosition();
        }

        if (this.vida > 0) {
            this.calcularVision();
        }
    }

    public updateLocalPosition = (data): void => {
        if (this.idComponente == data.idComponente) {
            this.setX(data.ubicacionX);
            this.setY(data.ubicacionY);
            this.setRotation(data.rotacion);
            this.setVida(data.vida);
            this.setBarraCombustible(data.barraCombustible);
            this.setAltitudAlta(data.altitudAlta);
            this.setTieneBomba(data.tieneBomba);
            this.setScale(data.scale);
            this.setShift(data.toqueShift);
            this.setDepth(data.depth);
            this.setSeMueve(data.semueve);
            this.setTeVi(data.teVi);
        }
    };

    public notifyPosition(): void {
        if (this.notifyServer) {
            WebSocketClient.notifyServer(GAME_EVENTS.MOVIMIENTO_AVION, {
                idJugador: this.idJugador,
                idComponente: this.idComponente,
                tipoComponente: this.tipoComponente,
                ubicacionX: this.x,
                ubicacionY: this.y,
                rotacion: this.rotation,
                vida: this.vida,
                sprite: this.sprite,
                sonido: this.sonido,
                altitudAlta: this.altitudAlta,
                tieneBomba: this.tieneBomba,
                barraCombustible: this.barraCombustible,
                rangoDisparo: this.rangoDisparo,
                scale: this.scale,
                toqueShift: this.toqueShift,
                bomba: this.bomba,
                depth: this.depth,
                semueve: this.semueve,
                teVi:this.teVi
            });
        }
    }

    public calcularVision(): void {
        let todos = this.scene.physics.overlapRect(0, 0, 1280, 851, true, true);
        let cercanos = this.scene.physics.overlapCirc(this.x, this.y, 200, true, true);
        cercanos.forEach((obc) => {
            if (
                "visible" in obc.gameObject &&
                "selectable" in obc.gameObject &&
                "idJugador" in obc.gameObject &&
                obc.gameObject.selectable === false &&
                this.idJugador !== obc.gameObject.idJugador
            ) {
                obc.gameObject.setVisible(true);
                obc.gameObject.memiran = true;
            }
            if (obc.gameObject.impacto == false) {
                obc.gameObject.setVisible(true);
                obc.gameObject.memiran = true;
            }
        });
    }
}
