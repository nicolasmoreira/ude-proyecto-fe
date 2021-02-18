import { Physics } from "phaser";
import { CST } from "../../CST";
import { Avion } from "./avion";
export abstract class Componente extends Phaser.Physics.Arcade.Sprite {
    private idCOmponente: integer;
    private tipoComponente: string;
    private ubicacionX: integer;
    private ubicacionY: integer;
    private rotacion: number;
    public vida: integer;
    private sprite: string;
    private sonido: string;

    
    constructor(scene:Phaser.Scene,idCOmponente: integer,tipoComponente: string,ubicacionX: integer,ubicacionY: integer,rotacion: number,vida: integer,sprite: string,sonido: string,frame?:number){
        super(scene,ubicacionX,ubicacionY,sprite,frame);
        this.idCOmponente=idCOmponente
        this.tipoComponente=tipoComponente
        this.ubicacionX=ubicacionX
        this.ubicacionX=ubicacionX
        this.vida=vida
        this.sprite=sprite
        this.sonido=sonido
        
    }

}
