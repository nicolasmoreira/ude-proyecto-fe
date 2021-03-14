import CONFIG from "../common/config";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
import { Componente } from "./componente";
import { Game, GameObjects, Scene } from "phaser";
import { Bala } from "./bala";
import { TIPO_BALA } from "./bala";
import { TIPO_PROVISION_EXPLOSIVOS } from "./provision";
import { CST } from "../../CST";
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
    public name = this.tipoComponente; //"avion";
    public imunidad: number;
    private bala: Bala;
    private vivo: Boolean;
    public fotoLateral: GameObjects.Sprite;
    public toqueShift: boolean;
    protected morir: boolean;
    protected bomba;
    public memiran
    //public tiempoShift:number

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
        selectable: boolean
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
        this.setData("speed", 200);
        this.setDepth(10);
        this.vivo = true;
        this.memiran=false
        this.toqueShift = false;
        this.morir = false;
        //this.tiempoShift=0;
        this.imunidad = 0;
        this.on(Phaser.Animations.Events.ANIMATION_COMPLETE, function () {
            this.releaseItem();
        }, this);
        this.cursorKeys = this.scene.input.keyboard.createCursorKeys();
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, Phaser.Physics.Arcade.DYNAMIC_BODY);
        this.bala = new Bala(
            this.scene,
            2280,
            1720,
            this.idComponente + 100,
            this.idJugador,
            this.notifyServer
        ).setScale(0.07);
        if (this.idJugador == 1) {
            this.fotoLateral = this.scene.add.sprite(this.x, 765, CST.IMAGENES.AVIONLATERAL).setScale(0.2);
        } else {
            this.fotoLateral = this.scene.add.sprite(this.x, 765, CST.IMAGENES.AVIONLATERAL2).setScale(0.2);
            this.setAngle(180);
        }
        this.bomba=this.scene.add.sprite(this.x,this.y-3,CST.IMAGENES.BOMBA).setDepth(-1).setScale(0.1)
        //this.bomba.setVisible(false)
        //this.balas = new Balas(this.scene,idJugador,3).setDepth(10);

        //this.setBodySize(100,100)
        // this.body.setOffset(115,60)
        //this.body.setCircle(50,115,60)
        this.setCollideWorldBounds(true, 1, 1); // SI PONES ESTO EL AVION NO SE VA pero tampoco se va cuando se "destruye"

        //this.setImmovable(true)//esto es para que solo podamos mover nosotros el objeto//ESTO DEBERIA ANDAR Y NO ANDA
        //usar this.body para ajustar la hitbox
        //this.body.setCollideWorldBounds() ESTO DEBERIA ANDAR Y NO ANDA
        //this.setCircle(200, -90, -100);
        // this.cuerpo = this.setCircle(50,125,125)

       
        this.semueve = false;
        this.visible = selectable;
        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_AVION, this.updateLocalPosition);
        // this.scene.matter.world.on('colision',this.collisionHandler) //explota por world
    }
    collisionHandler(arg0: string, collisionHandler: any) {
        throw new Error("Method not implemented.");
    }
    preload()
    {
   
    }
    create() {
       
        /*
        this.scene.anims.create({
            key: "volar",
            frameRate: 4,
            repeat: -1,
            frames: this.scene.anims.generateFrameNumbers("avion", {
                frames: [11, 12, 13],
            }),
        });*/
    }
    //set

    public getIdComponente() {
        return this.idComponente;
    }

    public setShift(x: boolean) {
        this.toqueShift = x;
    }
    public destruirAvion() {
        console.log("fui destruido");
        this.setTexture(this.sprite, 2).setDepth(1);
        this.fotoLateral.setVisible(false);
        this.scene.add.sprite(this.x, 820, this.sprite, 2).setScale(0.2);
        this.bomba.setVisible(false)
        //this.scene.anims.play("explotar",this)
        
        //this.play("explotar")
    }

    /*public setTiempoShift(x:null,ber)
    {
        //this.tiempoShift=x
    }*/
    public bajarVida(x: number) {
        this.vida = this.vida - x;
        console.log("mi vida bajo a " + this.vida);
        if (this.vida == 0) {
            this.vivo = false;
            //this.visible = false;
            this.destruirAvion();
            this.vida = this.vida - 1;

            //this.x = 2720;
            //this.y = 1720;
            //this.destroy();
        }
    }

    public setVida(x: number) {
        this.vida = x;
        if (this.vida == 0) {
            this.destruirAvion();
            this.vida = this.vida - 1;
        }
        /*if (this.vida == 0) {
            this.vivo = false;
            // this.x = 2720;
            // this.y = 1720;
            this.destroy();
        }*/
    }

    public getVida() {
        return this.vida;
    }

    public setSeMueve(x:boolean)
    {
        this.semueve=x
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

    move(x, y) {
        if (Math.abs(x) > 0) {
            //se mueve verticalmente
            //this.anims.play("volar", true);
        } //se mueve horizontalmente
        else {
            if (Math.abs(y) > 0) {
                // this.anims.play("volar", true);
            } else {
                this.anims.stop();
            }
        }
        this.setVelocity(x * CONFIG.FLY_SPEED, y * CONFIG.FLY_SPEED);
    }

    disparar(x, y, rotation) {
        this.bala.disparoAvion(x, y, rotation, this.idJugador, this.altitudAlta);
    }
    /*recibirDanio()
    {
        this.scene.physics.overlap(
            this,Balas,this.choca);
    }
    choca()
    {
        console.log("choca")
    }
*/

    preUpdate(time, delta) {
        this.memiran=false
        //this.tiempoShift=this.tiempoShift-1
        if(!this.semueve)
        {this.setDepth(1)
        }
        else
        {
            this.setDepth(2)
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
            if(this.tieneBomba)
            {
                this.bomba.setDepth(3)
                this.bomba.x=this.x
                this.bomba.y=785
                
              
            }
            else
            {
                this.bomba.setDepth(-1)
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
                    } else {
                        this.scene.physics.velocityFromRotation(
                            this.rotation,
                            2 * CONFIG.FLY_SPEED,
                            this.body.velocity
                        );
                        this.barraCombustible = this.barraCombustible - 0.01388;
                        this.setScale(0.3 * CONFIG.SPRITE_SIZE);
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
                CONFIG.avionEnfocado = this.idComponente;
                //CONFIG.artilleriaEnfocada=-1
                CONFIG.QUIEROMOVER = false;
                //CONFIG.TOQUEARTILLERIA=false
                this.semueve = true;

                //this.scene.run("LateralScene");
            });
            if (CONFIG.avionEnfocado == this.idComponente && this.enfocado) {
                if (this.cursorKeys.left.isDown) {
                    this.semueve = true;
                    if (this.altitudAlta == true) {
                        this.setAngularVelocity(-CONFIG.FLY_SPEED);
                    } else {
                        this.setAngularVelocity(-2 * CONFIG.FLY_SPEED);
                    }
                }
                if (this.cursorKeys.right.isDown) {
                    this.semueve = true;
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
                        this.setDepth(2);
                    }
                }
                if (this.cursorKeys.down.isDown) {
                    this.semueve = true;
                    this.altitudAlta = false;
                    this.setDepth(1);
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
                    // this.tiempoShift=200
                    //console.log(this.tiempoShift)
                } else {
                    this.setShift(false);
                }
                /*
                    if (this.scene.input.keyboard.checkDown(this.cursorKeys.shift, 100)) {
                        var objectos = this.scene.physics.overlapCirc(this.x, this.y, 15, true, false);
                        objectos.forEach((ob) => {
                            if (ob.gameObject.tipoProvision == "EXPLOSIVOS" && this.altitudAlta == false) {
                                if (ob.gameObject.getIdJugador() == this.idJugador) {
                                    if (ob.gameObject.getEstado()) {
                                        this.tieneBomba = true;
                                    }
                                } else {
                                    if (this.tieneBomba == true) {
                                        this.tieneBomba = false;
                                        ob.gameObject.destruir();
                                        ob.gameObject.setEstado(false);
                                    }
                                }

                                //console.log(ob.gameObject.getEstado());
                            }
                            if (ob.gameObject.tipoProvision == "COMBUSTIBLE" && this.altitudAlta == false) {
                                if (this.tieneBomba) {
                                    this.tieneBomba = false;
                                    ob.gameObject.destruir();
                                    ob.gameObject.setEstado(false);
                                }
                            }
                        });
                    }*/
                /*if (this.scene.input.keyboard.checkDown(this.cursorKeys.space, 600)) {
                        //tirar bomba
                    }*/
            } else {
                if (this.enfocado == false && this.semueve) {
                    this.setAngularVelocity(45);
                    this.scene.physics.velocityFromRotation(this.rotation, 20, this.body.velocity);
                }
            }
            this.notifyPosition();
            var objectos = this.scene.physics.overlapCirc(this.x, this.y, 25, true, false);//lo cambie de 15
            objectos.forEach((ob) => {
                if (this.selectable) {
                    if (ob.gameObject.name == TIPO_BALA) {
                        if (ob.gameObject.idJugador != this.idJugador) {
                            if (ob.gameObject.altitudAlta == this.altitudAlta) {
                                if (this.imunidad < 0) {
                                    this.bajarVida(1);
                                    ob.gameObject.setImpacto(true);
                                    this.imunidad = 15;
                                    ob.gameObject.x = 2720;
                                    ob.gameObject.y = 1720;
                                }
                                //ob.gameObject.test(2720, 1720);
                                //ob.gameObject.setVisible(false);
                                //ob.gameObject.setImpacto(true);
                                /*if (this.vida == 0) {
                                        this.x = 2720;
                                        this.y = 1720;
                                    }*/
                            }
                        }
                    } else {
                        if (ob.gameObject.name == TIPO_AVION && ob.gameObject.idJugador != this.idJugador) {
                            if (ob.gameObject.altitudAlta == this.altitudAlta && ob.gameObject.vida > 0) {
                                console.log("chocaron");
                                if(this.semueve && ob.gameObject.semueve)
                                {
                                    this.setVida(0);

                                }
                                
                                //this.destruirAvion()
                                //bajarVida(5);
                                //ob.gameObject.bajarVida(5);
                                /*this.x = 2720;
                                    this.y = 1720;*/
                                //ob.gameObject.x = 2720;
                                //ob.gameObject.y = 1720;
                                //this.destroy()
                            }
                        }
                    }
                    if (ob.gameObject.tipoProvision == "COMBUSTIBLE" && this.altitudAlta == false) {
                        if (ob.gameObject.getIdJugador() == this.idJugador) {
                            if (ob.gameObject.getEstado()) {
                                //console.log("Cargue");
                                //console.log(ob.gameObject.getIdJugador());
                                this.setBarraCombustible(260);
                            }
                        } else {
                            if (this.tieneBomba) {
                                if (ob.gameObject.recibiBomba && !CONFIG.EXPLOTECOMBUSTIBLE) {
                                    this.tieneBomba = false;
                                    CONFIG.EXPLOTECOMBUSTIBLE = true;
                                }

                                //ESTO HAY QUE SACARLO CUANDO SE SUELTE CON UNA TECLA
                                //ob.gameObject.destruir();
                                // ob.gameObject.setEstado(false);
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
                                    CONFIG.EXPLOTEMUNICION = true;
                                } //ESTO HAY QUE SACARLO CUANDO SE SUELTE CON UNA TECLA
                                /*
                                    console.log("tire bomba sin permiso");
                                    ob.gameObject.destruir();
                                    ob.gameObject.setEstado(false);
                                    console.log(ob.gameObject.getEstado());*/
                            }
                        }
                        //console.log(ob.gameObject.getEstado());
                    }

                    if (ob.gameObject.tipoDefensa == "TORRETA" && this.idJugador != ob.gameObject.idJugador) {
                        if (ob.gameObject.recibiBomba && !CONFIG.EXPLOTOTORRETA) {
                            //console.log(" TE SACO LA BOMBA TORRETA"+this.idJugador);
                            this.tieneBomba = false;
                            CONFIG.EXPLOTOTORRETA = true;
                        }
                    }
                }
            });

            var objectos = this.scene.physics.overlapCirc(this.x, this.y, 1, true, true);
            objectos.forEach((ob) => {
                if (ob.gameObject.idJugador != this.idJugador)
                    if (ob.gameObject.tipoDefensa == "ARTILLERIA") {
                        //console.log(ob.gameObject.recibiBomba);
                        if (ob.gameObject.recibiBomba && !ob.gameObject.morir) {
                             console.log(" TE SACO LA BOMBA Artilleria");
                            this.tieneBomba = false;
                            //CONFIG.EXPLOTOARTILLERIA = true;
                        }
                    }
            });
        } else {
            //cero de vida o cero de nafta
            // this.sinNafta();
            //this.destroy();

            this.vivo = false;
            //this.x = 2720;
            // this.y = 1720;
            this.body.stop();
            if (!this.morir) {
                this.destruirAvion();
                this.morir = true;
            }
            //se hace infinitas veces
            this.notifyPosition();
        }

        if (this.vida > 0) {
            this.calcularVision();
        }
    }

    public updateLocalPosition = (data): void => {
        if (this.idComponente == data.idComponente) {
            //console.log("tro");
            this.setX(data.ubicacionX);
            this.setY(data.ubicacionY);
            this.setRotation(data.rotacion);
            this.setVida(data.vida);
            this.setBarraCombustible(data.barraCombustible);
            this.setAltitudAlta(data.altitudAlta);
            this.setTieneBomba(data.tieneBomba);
            this.setScale(data.scale);
            this.setShift(data.toqueShift);
            this.setDepth(data.depth)
            this.setSeMueve(data.semueve)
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
                bomba:this.bomba,
                depth:this.depth,
                semueve:this.semueve
            });
        }
    }

    public calcularVision(): void {
        let todos = this.scene.physics.overlapRect(0,0,1280,851,true,true)
        let cercanos = this.scene.physics.overlapCirc(this.x, this.y, 200, true, true);
/*
        todos.forEach((ob) => {
            if (
                "visible" in ob.gameObject &&
                "selectable" in ob.gameObject &&
                "idJugador" in ob.gameObject &&
                ob.gameObject.selectable === false &&
                this.idJugador !== ob.gameObject.idJugador
            ) {
                ob.gameObject.setVisible(false);
            }
        });
*/
        cercanos.forEach((obc) => {
            if (
                "visible" in obc.gameObject &&
                "selectable" in obc.gameObject &&
                "idJugador" in obc.gameObject &&
                obc.gameObject.selectable === false &&
                this.idJugador !== obc.gameObject.idJugador
            ) {
                obc.gameObject.setVisible(true);
                obc.gameObject.memiran=true
            }
        });
    }
}
