class StageCompleteScene extends Phaser.Scene {
  constructor() {
    super({ key: 'StageComplete' })
  }

  init(data) {
    this.currentStage = data.stage
    this.score = data.score
  }

  create() {
    this.add.rectangle(400, 300, 800, 600, 0x1a1a2e)

    this.add.text(400, 170, 'STAGE CLEAR!', {
      fontSize: '52px', fill: '#f1c40f',
      fontFamily: 'monospace', fontStyle: 'bold',
      stroke: '#000000', strokeThickness: 5
    }).setOrigin(0.5)

    this.add.text(400, 255, `Stage ${this.currentStage} Complete`, {
      fontSize: '24px', fill: '#ffffff', fontFamily: 'monospace'
    }).setOrigin(0.5)

    this.add.text(400, 300, `Score: ${this.score}`, {
      fontSize: '26px', fill: '#f1c40f', fontFamily: 'monospace'
    }).setOrigin(0.5)

    const isLastStage = this.currentStage >= STAGE_CONFIG.length

    if (isLastStage) {
      this.add.text(400, 380, 'ALL STAGES CLEARED!', {
        fontSize: '30px', fill: '#2ecc71',
        fontFamily: 'monospace', fontStyle: 'bold'
      }).setOrigin(0.5)

      this._addButton(400, 460, '[ BACK TO MENU ]', '#3498db', '#2980b9', () => {
        this.scene.start('Menu')
      })
    } else {
      this.add.text(400, 365, `Next: Stage ${this.currentStage + 1}`, {
        fontSize: '18px', fill: '#aaaaaa', fontFamily: 'monospace'
      }).setOrigin(0.5)

      const btn = this._addButton(400, 440, '[ NEXT STAGE ]', '#2ecc71', '#27ae60', () => {
        this.scene.start('Game', {
          stage: this.currentStage + 1,
          score: this.score
        })
      })

      this.tweens.add({
        targets: btn, alpha: 0.5,
        duration: 700, yoyo: true, repeat: -1
      })
    }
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
