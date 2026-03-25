class GameOverScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameOver' })
  }

  init(data) {
    this.finalScore = data.score
    this.stage = data.stage
  }

  create() {
    this.add.rectangle(400, 300, 800, 600, 0x1a1a2e)

    this.add.text(400, 155, 'GAME OVER', {
      fontSize: '60px', fill: '#e74c3c',
      fontFamily: 'monospace', fontStyle: 'bold',
      stroke: '#000000', strokeThickness: 6
    }).setOrigin(0.5)

    this.add.text(400, 250, `Reached Stage ${this.stage}`, {
      fontSize: '22px', fill: '#aaaaaa', fontFamily: 'monospace'
    }).setOrigin(0.5)

    this.add.text(400, 300, `Final Score: ${this.finalScore}`, {
      fontSize: '30px', fill: '#f1c40f',
      fontFamily: 'monospace', fontStyle: 'bold'
    }).setOrigin(0.5)

    const retryBtn = this._addButton(400, 400, '[ RETRY ]', '#2ecc71', '#27ae60', () => {
      this.scene.start('Game', { stage: 1, score: 0 })
    })

    this._addButton(400, 470, '[ MENU ]', '#3498db', '#2980b9', () => {
      this.scene.start('Menu')
    })

    this.tweens.add({
      targets: retryBtn, alpha: 0.5,
      duration: 700, yoyo: true, repeat: -1
    })
  }

  _addButton(x, y, label, colorNormal, colorHover, onClick) {
    const btn = this.add.text(x, y, label, {
      fontSize: '28px', fill: colorNormal,
      fontFamily: 'monospace',
      stroke: '#000000', strokeThickness: 3
    }).setOrigin(0.5).setInteractive({ useHandCursor: true })

    btn.on('pointerover', () => btn.setStyle({ fill: colorHover }))
    btn.on('pointerout',  () => btn.setStyle({ fill: colorNormal }))
    btn.on('pointerdown', onClick)
    return btn
  }
}
