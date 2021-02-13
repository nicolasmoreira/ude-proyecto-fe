import { CST } from "./../../CST";
export class MenuScene extends Phaser.Scene{
    constructor(){
        super({
            key: CST.SCENES.MENU
        })
    }
    init(data: any){
        console.log(data);
        console.log("llegue a menu")
    }
    
    create(){
        this.add.image(this.game.renderer.width/2,this.game.renderer.height*0.20,CST.IMAGENES.TITULO).setDepth(1);
        this.add.image(0,0,CST.IMAGENES.FONDO).setOrigin(0).setDepth(0);
        let playButton =this.add.image(this.game.renderer.width/2,this.renderer.height/2,CST.IMAGENES.PLAY).setDepth(1);
        /*
        let hoverSprite = this.add.sprite(100,100,"cat").setDepth(2);
        hoverSprite.setScale(2);
        hoverSprite.setVisible(false);
        this.anims.create({
            key:"walk",
            frameRate: 4,
            repeat: -1,
            frames: this.anims.generateFrameNumbers("cat",{
                frames: [0,1,2,3]
            })
        })
        */
        let avion = this.add.image(100,100,CST.IMAGENES.AVION).setDepth(3).setScale(2);
        avion.setScale(0.35)
        avion.setVisible(false)
        /*
        this.sound.play(CST.AUDIO.TITLE,{
            loop :true
                 })
        */   
       playButton.setInteractive();

       playButton.on("pointerover",()=>{
           console.log("holiiii")
           avion.setVisible(true);
           avion.x = playButton.x -175
           avion.y = playButton.y
           /*
           hoverSprite.setVisible(true);
           hoverSprite.play("walk");
           hoverSprite.x = hoverSprite.x +175
           hoverSprite.y = playButton.y
           */

       })

       playButton.on("pointerout",() =>{
        console.log("chauuu")   
        
        avion.setVisible(false);
        avion.x = avion.x -175

        
        })
        playButton.on("pointerup",() =>{
            this.scene.start(CST.SCENES.PLAY);
            this.sound.stopAll();
    
            })

            
        
    }

}