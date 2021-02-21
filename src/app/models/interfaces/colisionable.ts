interface Colisionable {
    handleCollision: (_event: Phaser.Physics.Matter.Events.CollisionStartEvent, bodyA: any, bodyB: any) => void;
}
