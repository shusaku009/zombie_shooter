const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#1a1a2e',
  physics: {
    default: 'arcade',
    arcade: { debug: false }
  },
  scene: [
    BootScene,
    MenuScene,
    GameScene,
    UIScene,
    StageCompleteScene,
    GameOverScene
  ]
}

new Phaser.Game(config)
