import CONFIG from "../common/config";

class LateralScene extends Phaser.Scene {
    create() {
        this.add.text(CONFIG.LARGOPANTALLA - 10, CONFIG.ANCHOPANTALLA - 10, "Combustible restante", {
            font: "16pt Arial",
        });
    }
}

export default LateralScene;
