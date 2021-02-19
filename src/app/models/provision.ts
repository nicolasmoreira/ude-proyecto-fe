import { Componente } from "./componente";

export class Provision extends Componente {
    protected tipoProvision: string;
    protected cantProvision: number;
  
    
    constructor(scene:Phaser.Scene,idCOmponente: integer,tipoComponente: string,ubicacionX: integer,ubicacionY: integer,rotacion: number,vida: integer,sprite: string,sonido: string,tipoProvision: string,cantProvision: number,frame?:number){
        super(scene,idCOmponente,tipoComponente,ubicacionX,ubicacionY,rotacion,vida,sprite,sonido,frame)
        this.tipoProvision=tipoProvision;
        this.cantProvision=cantProvision;
    }
}
