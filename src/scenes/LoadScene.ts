import { MenuScene } from "./MenuScene";
import { CST } from "../CST";
export class LoadScene extends Phaser.Scene{
    constructor(){
        super({
            key: CST.SCENES.LOAD
        }
        )}
        init(){
    
        }

        loadImages(){
            this.load.setPath("./assets/imagenes");
            
            for(let imagen in CST.IMAGENES){
                //@ts-ignore
                this.load.image(CST.IMAGENES[imagen],CST.IMAGENES[imagen]);
            }

        }

        loadAudio(){
            this.load.setPath("./assets/audio");
            
            for(let audio in CST.AUDIO){
                //@ts-ignore
                this.load.audio(CST.AUDIO[audio],CST.AUDIO[audio]);
            }

        }
        loadSprites(){
            this.load.setPath("./assets/sprites");
            
            for(let sprite in CST.SPRITES){
                //@ts-ignore
                this.load.spritesheet(CST.SPRITES[sprite],CST.SPRITES[sprite],16, 16);
            }

        }
        preload(){

            this.loadImages();
            this.loadAudio();
            this.loadSprites();
            this.load.spritesheet("gato","cat.png", {
                frameHeight: 32,
                frameWidth: 32
            });

            //this.load.image("fondo","./assets/imagenes/cielo.png");

            //this.load.image("options_button","./assets/options_button.png");

            //this.load.image("play_button","./assets/jugar.png");

            //this.load.image("titulo","./assets/titulo.png");

            //this.load.image("fondoplay","./assets/fondoplay.png")
            /*
            this.load.spritesheet("cat","./assets/cat.png",{
                frameHeight: 32,
                frameWidth: 32
            });
            */
           //this.load.image("avionmenu","./assets/avionmenu.png")
            //this.load.audio("title_music","./assets/Doom Theme 8 bit version.mp3");

            let loadingBar = this.add.graphics({
                fillStyle: {
                    color: 0xffffff
                }
            })
            /*
            //simular la barra
            for (let i= 0; i <100;i++){
                this.load.spritesheet("cat" +i,"./assets/cat.png",{
                    frameHeight: 32,
                    frameWidth: 32
                });
            }
            */
           
            this.load.on("progress",(percent: number)=>{
                loadingBar.fillRect(0,this.game.renderer.height/2,this.game.renderer.width*percent,50)
                console.log(percent)
                
            })

            this.load.on("complete",()=>{
                console.log("done")
            })
            
        }

        create(){
            this.scene.start(CST.SCENES.MENU)
            
            
            
        }
}