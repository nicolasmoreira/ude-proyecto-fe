import { Componente } from "./componente";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
import CONFIG from "../common/config";

export class Proyectil extends Componente /*implements Synchronizable*/ 
{
    protected tipoProyectil: string;
    protected cantidad: integer;
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;
    private alto = false;

    constructor
    (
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
    )
    {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido, frame);
        this.tipoProyectil = tipoProyectil;
        this.cantidad = cantidad;
        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_TORRETA, this.updateLocalPosition);
    }


    public fire (x, y,rotation)
    {
        this.body.reset(x, y);

        this.setActive(true);
        this.setVisible(true);
        this.scene.physics.velocityFromRotation(rotation, 4 * CONFIG.FLY_SPEED, this.body.velocity);

            
     }

    public updateLocalPosition = (data): void =>
    {
        //if (this.getData('nick') === data.nick && this.getData('id') === data.idComponente) {
        this.setX(data.ubicacionX);
        this.setY(data.ubicacionY);
        this.setRotation(data.rotacion);
        //}
    };

    public notifyPosition(): void
    {
        WebSocketClient.notifyServer(GAME_EVENTS.MOVIMIENTO_TORRETA,
        {
            idComponente: this.idComponente,
            tipoComponente: this.tipoComponente,
            ubicacionX: this.x,
            ubicacionY: this.y,
            rotacion: this.rotation,
            vida: this.vida,
            sprite: this.sprite,
            sonido: this.sonido,
            tipoProyectil: this.tipoProyectil,
            cantidad: this.cantidad
        });
    }


    public handleCollision(_event: Phaser.Physics.Matter.Events.CollisionStartEvent, bodyA: any, bodyB: any): void
    {
        if (bodyA.GameObject && bodyB.GameObject)
        {
            this.scene.matter.world.removeListener("colision", this.handleCollision);
        }
    }
}
