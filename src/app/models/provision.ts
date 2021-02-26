import { Componente } from "./componente";

export const TIPO_PROVISION_COMBUSTIBLE = "COMBUSTIBLE";
export const TIPO_PROVISION_EXPLOSIVOS = "EXPLOSIVOS";
export class Provision extends Componente
{
    protected tipoProvision: string;
    protected cantProvision: number;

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
        tipoProvision: string,
        cantProvision: number,
        frame?: number
    )
    {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido);
        this.tipoProvision = tipoProvision;
        this.cantProvision = cantProvision;
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
    }

    public getCantidadProvidion()
    {
        return this.cantProvision
    }
}
