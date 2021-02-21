import { Componente } from "./componente";
import { Proyectil } from "./proyectil";

export class Defensa extends Componente {
    protected tipoDefensa: string;
    protected rangoDisparo: number;
    protected demoraDesplazamiento: number;
    protected municion: Proyectil;
    protected spriteLateral: string;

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
        tipoDefensa: string,
        rangoDisparo: number,
        demoraDesplazamiento: number,
        municion: Proyectil,
        spriteLateral: string
    ) {
        super(scene, idCOmponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido);
        this.tipoDefensa = tipoDefensa;
        this.rangoDisparo = rangoDisparo;
        this.demoraDesplazamiento = demoraDesplazamiento;
        this.municion = municion;
        this.spriteLateral = spriteLateral;
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
        this.setCircle(200, -100, -100);
    }
}
