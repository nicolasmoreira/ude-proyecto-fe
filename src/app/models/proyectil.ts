import { Componente } from "./componente";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
import CONFIG from "../common/config";

export class Proyectil extends Componente /*implements Synchronizable*/ {
    protected tipoProyectil: string;
    protected cantidad: integer;
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;
    private alto = false;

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
        tipoProyectil: string,
        cantidad: integer,
        frame?: number
    ) {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido, frame);
        this.tipoProyectil = tipoProyectil;
        this.cantidad = cantidad;
        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_TORRETA, this.updateLocalPosition);
    }
    /*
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
        if (this.cursorKeys.left.isDown) {
            //if(this.alto=true)
            this.move(-1, 0);
            this.setAngle(180);
        }

        if (this.cursorKeys.right.isDown) {
            /* if(this.alto==true)
            {
                this.move(2,0)
            }*/ /*
            this.move(1, 0);
            this.setAngle(0);
        }

        if (this.cursorKeys.up.isDown) {
            this.move(0, -1);
            this.setAngle(-90);
        }

        if (this.cursorKeys.down.isDown) {
            this.move(0, 1);
            this.setAngle(90);
        }

        if (this.cursorKeys.space.isDown) {
            this.alto = this.alto!;
        }

        this.notifyPosition();
    }
    */

    public updateLocalPosition = (data): void => {
        //if (this.getData('nick') === data.nick && this.getData('id') === data.idComponente) {
        this.setX(data.ubicacionX);
        this.setY(data.ubicacionY);
        this.setRotation(data.rotacion);
        //}
    };

    public notifyPosition(): void {
        WebSocketClient.notifyServer(GAME_EVENTS.MOVIMIENTO_TORRETA,{
            idComponente: 1,
            tipoComponente: "Proyectil",
            ubicacionX: this.x,
            ubicacionY: this.y,
            rotacion: this.rotation,
            vida: 100,
            sprite: "ASDADASDAD",
            sonido: "ASDADASDAD",
            tipoProyectil: "Bomba",
            cantidad: 5
        });
    }
    
}
