import { Physics } from "phaser";
import { CST } from "../../CST";
import { Componente } from "./componente";
export class Artilleria extends Componente{
    private id;
    private vision: Phaser.GameObjects.Sprite;
    private spriteLateral: Phaser.GameObjects.Sprite;
    

    constructor(scene:Phaser.Scene,idCOmponente: integer,tipoComponente: string,ubicacionX: integer,ubicacionY: integer,rotacion: number,vida: integer,sprite: string,sonido: string){
        super(scene,idCOmponente,tipoComponente,ubicacionX,ubicacionY,rotacion,vida,sprite,sonido);
        //scene.sys.updateList.add(this);
        //scene.sys.displayList.add(this);
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
        this.setCircle(200,-100,-100)


      
        
    }

   

    public create()
    {


    }

    public preUpdate()
    {

    }
}