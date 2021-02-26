import { Physics } from "phaser";
export abstract class Componente extends Phaser.Physics.Arcade.Sprite
{
    protected idComponente: integer;
    protected tipoComponente: string;
    protected ubicacionX: integer;
    protected ubicacionY: integer;
    protected rotacion: number;
    protected vida: integer;
    protected sprite: string;
    protected sonido: string;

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
        frame?: number
    ) 
    {
        super(scene, ubicacionX, ubicacionY, sprite, frame);
        this.idComponente = idComponente;
        this.tipoComponente = tipoComponente;
        this.ubicacionX = ubicacionX;
        this.ubicacionX = ubicacionX;
        this.vida = vida;
        this.sprite = sprite;
        this.sonido = sonido;
        this.setAngle(rotacion);
    }
}
