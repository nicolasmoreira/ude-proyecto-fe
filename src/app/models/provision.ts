import { CST } from "../../CST";
import { Componente } from "./componente";

export const TIPO_PROVISION_COMBUSTIBLE = "COMBUSTIBLE";
export const TIPO_PROVISION_EXPLOSIVOS = "EXPLOSIVOS";
export class Provision extends Componente {
    protected tipoProvision: string;
    protected cantProvision: number;
    public idJugador: number;
    public vivo: boolean;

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
        tipoProvision: string,
        cantProvision: number,
        idJugador: integer,
        frame?: number
    ) {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido);
        this.tipoProvision = tipoProvision;
        this.cantProvision = cantProvision;
        this.idJugador = idJugador;
        this.vivo = true;
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
    }

    public setEstado(x: boolean) {
        this.vivo = x;
    }
    public getCantidadProvidion() {
        return this.cantProvision;
    }

    public getIdJugador() {
        return this.idJugador;
    }
    public getEstado() {
        return this.vivo;
    }

    public destruir() {
        if (this.tipoProvision == "EXPLOSIVOS") {
            this.setTexture("explosivos", 4);
            //console.log("fui destruido");
            this.vivo = false;
        } else {
            this.setTexture("gas", 1);
        }
    }
}
