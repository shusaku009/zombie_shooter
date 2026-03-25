class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Menu' })
  }

  create() {
    this.add.tileSprite(0, 0, 800, 600, 'tile').setOrigin(0, 0).setAlpha(0.5)

    this.add.text(400, 130, 'ZOMBIE SHOOTER', {
      fontSize: '52px',
      fill: '#e74c3c',
      fontFamily: 'monospace',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 6
    }).setOrigin(0.5)

    this.add.text(400, 200, 'Survive the undead horde!', {
      fontSize: '20px',
      fill: '#aaaaaa',
      fontFamily: 'monospace'
    }).setOrigin(0.5)

    const startBtn = this.add.text(400, 330, '[ CLICK TO START ]', {
      fontSize: '30px',
      fill: '#2ecc71',
      fontFamily: 'monospace',
      stroke: '#000000',
      strokeThickness: 3
    }).setOrigin(0.5).setInteractive({ useHandCursor: true })

    startBtn.on('pointerover', () => startBtn.setStyle({ fill: '#27ae60' }))
    startBtn.on('pointerout',  () => startBtn.setStyle({ fill: '#2ecc71' }))
    startBtn.on('pointerdown', () => this.scene.start('Game', { stage: 1, score: 0 }))

    this.tweens.add({
      targets: startBtn,
      alpha: 0.5,
      duration: 700,
      yoyo: true,
      repeat: -1
    })

    // Controls info
    this.add.text(400, 440, 'WASD : Move', {
      fontSize: '16px', fill: '#888888', fontFamily: 'monospace'
    }).setOrigin(0.5)
    this.add.text(400, 465, 'Mouse : Aim', {
      fontSize: '16px', fill: '#888888', fontFamily: 'monospace'
    }).setOrigin(0.5)
    this.add.text(400, 490, 'Left Click : Shoot', {
      fontSize: '16px', fill: '#888888', fontFamily: 'monospace'
    }).setOrigin(0.5)

    // Stage info
    this.add.text(400, 555, `${STAGE_CONFIG.length} Stages`, {
      fontSize: '14px', fill: '#666666', fontFamily: 'monospace'
    }).setOrigin(0.5)
  }
}
