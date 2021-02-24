import CONFIG from "../common/config";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
import { Componente } from "./componente";

export class Avion extends Componente implements Synchronizable, Colisionable {
    private altitudAlta: boolean;
    private tieneBomba: boolean;
    public barraCombustible: number;
    private rangoDisparo: number;
    private enfocado: boolean;
    private idJugador: integer;
    private spriteLateral: Phaser.GameObjects.Sprite;
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;
    private semueve: boolean;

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
        idJugador: integer
    ) {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido, frame);
        this.altitudAlta = altitudAlta;
        this.barraCombustible = barraCombustible;
        this.tieneBomba = tieneBomba;
        this.vida = vida;
        this.enfocado = enfocado;
        this.idJugador = idJugador;
        this.scene.sys.updateList.add(this);
        this.scene.sys.displayList.add(this);
        this.setData("speed", 200);
        this.cursorKeys = this.scene.input.keyboard.createCursorKeys();
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, Phaser.Physics.Arcade.DYNAMIC_BODY);
        //this.setImmovable(true)//esto es para que solo podamos mover nosotros el objeto//ESTO DEBERIA ANDAR Y NO ANDA
        //usar this.body para ajustar la hitbox
        //this.body.setCollideWorldBounds() ESTO DEBERIA ANDAR Y NO ANDA
        this.setCircle(200, -100, -100);
        this.semueve = false;

        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_AVION, this.updateLocalPosition);
        //this.scene.matter.world.on('colision',this.collisionHandler) //explota por world
    }
    collisionHandler(arg0: string, collisionHandler: any) {
        throw new Error("Method not implemented.");
    }
    create() {
        this.scene.anims.create({
            key: "volar",
            frameRate: 4,
            repeat: -1,
            frames: this.scene.anims.generateFrameNumbers("avion", {
                frames: [11, 12, 13],
            }),
        });
    }
    //set
    public bajarvida(x: number) {
        this.vida = this.vida - x;
    }
    public setVida(x: number) {
        this.vida = x;
    }
    public getVida() {
        return this.vida;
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
        return (this.tieneBomba = tieneBomba);
    }

    move(x, y) {
        if (Math.abs(x) > 0) {
            //se mueve verticalmente
            this.anims.play("volar", true);
        } //se mueve horizontalmente
        else {
            if (Math.abs(y) > 0) {
                this.anims.play("volar", true);
            } else {
                this.anims.stop();
            }
        }

        this.setVelocity(x * CONFIG.FLY_SPEED, y * CONFIG.FLY_SPEED);
    }

    preUpdate() {
        // let direccion = {x:0,y:0 }
        //console.log(this.barraCombustible)
        if (this.semueve == true) {
            if (this.altitudAlta == false) {
                // this.setScale(0.3)
                this.barraCombustible = this.barraCombustible - 0.0277;
            } else {
                //this.setScale(0.5)
                this.barraCombustible = this.barraCombustible - 0.0555;
            }
        }

        /*if(this.barraCombustible==0)
            this.destroy()*/
        if (this.cursorKeys.left.isDown) {
            this.semueve = true;
            if (this.altitudAlta == true) {
                this.move(-1, 0);
                this.setScale(0.5);
            } else {
                this.move(-2, 0);
                this.setScale(0.3);
            }

            this.setAngle(180);
        }

        if (this.cursorKeys.right.isDown) {
            this.semueve = true;
            if (this.altitudAlta == true) {
                this.move(1, 0);
                this.setScale(0.5);
            } else {
                this.setScale(0.3);
                this.move(2, 0);
            }

            this.setAngle(0);
        }

        if (this.cursorKeys.up.isDown) {
            this.semueve = true;
            if (this.altitudAlta == true) {
                this.move(0, -1);
                this.setScale(0.5);
            } else {
                this.move(0, -2);
                this.setScale(0.3);
            }

            this.setAngle(-90);
        }
        if (this.cursorKeys.down.isDown) {
            this.semueve = true;
            if (this.altitudAlta == true) {
                this.setScale(0.5);
                this.move(0, 1);
            } else {
                this.move(0, 2);
                this.setScale(0.3);
            }
            this.setAngle(90);
        }

        if (this.scene.input.keyboard.checkDown(this.cursorKeys.space, 600)) {
            this.altitudAlta = !this.altitudAlta;
            console.log(this.altitudAlta);
        }

        this.notifyPosition();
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
        }
    };

    public notifyPosition(): void {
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
            tieneBomba: false,
            barraCombustible: this.barraCombustible,
            rangoDisparo: this.rangoDisparo,
        });
    }

    public handleCollision(_event: Phaser.Physics.Matter.Events.CollisionStartEvent, bodyA: any, bodyB: any): void {
        if (bodyA.GameObject && bodyB.GameObject) {
            this.scene.matter.world.removeListener("colision", this.handleCollision);
        }
    }
}
