import { Componente } from "./componente";

export class Proyectil extends Componente {
    private tipoProyectil: string;
    private cantidad: integer;

    constructor(
        scene: Phaser.Scene,
        idCOmponente: integer,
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
        super(scene, idCOmponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido, frame);
        this.tipoProyectil = tipoProyectil;
        this.cantidad = cantidad;
    }
}
