import { CST } from "../CST";
export class PlayScene extends Phaser.Scene{
    keyboard!: any;
    avion! : Phaser.GameObjects.Image;
    avion2! : Phaser.GameObjects.Image;
    aviones!:any;
    cursorKeys!: Phaser.Types.Input.Keyboard.CursorKeys;
    constructor(){
        super({
            key: CST.SCENES.PLAY
        })
    }
    init(data: any){
        console.log(data);
        console.log("lo tengo")
    }

    preload(){
        
    }

    create(){

        this.add.image(0,0,CST.IMAGENES.FONDOPLAY).setOrigin(0).setDepth(0).setScale(1.05);
        this.add.image(500,400,CST.IMAGENES.BASE).setDepth(3);


        
        this.avion =this.add.image(100,100,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);
        this.avion2 =this.add.image(400,300,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);

        this.cursorKeys = this.input.keyboard.createCursorKeys();
        

        this.keyboard = this.input.keyboard.addKeys("W, A, S, D");
        this.input.on("pointermove",(pointer: Phaser.Input.Pointer)=>{
            if(pointer.isDown){
                
            }
        })
        this.aviones =this.physics.add.group();
        this.aviones.add(this.avion);
        this.aviones.add(this.avion2);
        this.physics.add.collider(this.avion,this.avion2);


    }
    /*
    moveravion(avion,velocidad){
        avion.y += velocidad;
    }
    */
/*
    moverAvion(){
        if(this.cursorKeys.left.isDown{
            this.avion.
        }
    }
*/
 
    
    
    posxaleatoria(){
        var pos = Phaser.Math.Between(0,this.game.renderer.width)
    }
    /*
    update(){
        this.movePlayerManager()
    
    }
    */
    
    update(time: number,delta:number){



        
        if(this.keyboard.D.isDown === true){
           this.avion.setRotation(1.570796);
            this.avion.x =this.avion.x + 64*(delta/1000);
            
        }

        if(this.keyboard.A.isDown === true){
            this.avion.setRotation(-1.570796);
            this.avion.x =this.avion.x - 64*(delta/1000);
        }


        if(this.keyboard.W.isDown  === true){
           this.avion.setRotation(0);
            this.avion.y =this.avion.y - 64*(delta/1000);
        }


        if(this.keyboard.S.isDown === true){
            this.avion.setRotation(3.141593);
            this.avion.y =this.avion.y + 64*(delta/1000);
        }
        
        if(this.keyboard.S.isDown && this.keyboard.D.isDown === true){
            this.avion.setRotation(2.356194);
             this.avion.y =this.avion.y - 32*(delta/1000);
             this.avion.x =this.avion.x + 32*(delta/1000);
         }

         if(this.keyboard.S.isDown && this.keyboard.A.isDown === true){
            this.avion.setRotation(-2.356194);
             this.avion.y =this.avion.y + 32*(delta/1000);
             this.avion.x =this.avion.x - 32*(delta/1000);
         }
         
         if(this.keyboard.A.isDown && this.keyboard.W.isDown === true){
            this.avion.setRotation(-0.7853982);
             this.avion.y =this.avion.y + 32*(delta/1000);
             this.avion.x =this.avion.x - 32*(delta/1000);
         }

         if(this.keyboard.D.isDown && this.keyboard.W.isDown === true){
            this.avion.setRotation(+0.7853982);
             this.avion.y =this.avion.y + 32*(delta/1000);
             this.avion.x =this.avion.x - 32*(delta/1000);
         }
         
         


    }

}