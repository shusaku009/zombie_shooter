class UIScene extends Phaser.Scene {
  constructor() {
    super({ key: 'UI' })
  }

  init(data) {
    this.gameScene = data.scene
  }

  create() {
    const { currentStage, score, player, zombiesToKill } = this.gameScene

    // Stage label
    this.add.text(16, 14, `STAGE ${currentStage}`, {
      fontSize: '20px', fill: '#ffffff',
      fontFamily: 'monospace', fontStyle: 'bold',
      stroke: '#000000', strokeThickness: 3
    })

    // Score
    this.scoreText = this.add.text(16, 42, `SCORE: ${score}`, {
      fontSize: '18px', fill: '#f1c40f',
      fontFamily: 'monospace',
      stroke: '#000000', strokeThickness: 2
    })

    // Kill counter
    this.killText = this.add.text(16, 68, `KILLS: 0 / ${zombiesToKill}`, {
      fontSize: '16px', fill: '#e74c3c',
      fontFamily: 'monospace',
      stroke: '#000000', strokeThickness: 2
    })

    // HP bar
    this.add.text(580, 14, 'HP', {
      fontSize: '16px', fill: '#ffffff',
      fontFamily: 'monospace', fontStyle: 'bold'
    })
    this.hpHearts = []
    this._drawHP(player.currentHP, player.maxHP)

    // Controls hint (bottom)
    this.add.text(400, 592, 'WASD: Move   Mouse: Aim   Click: Shoot', {
      fontSize: '12px', fill: '#555555',
      fontFamily: 'monospace'
    }).setOrigin(0.5, 1)

    // Event listeners
    this.gameScene.events.on('scoreUpdate', score => {
      this.scoreText.setText(`SCORE: ${score}`)
    }, this)

    this.gameScene.events.on('killUpdate', (killed, total) => {
      this.killText.setText(`KILLS: ${killed} / ${total}`)
    }, this)

    this.gameScene.events.on('hpUpdate', (current, max) => {
      this._drawHP(current, max)
    }, this)
  }

  _drawHP(current, max) {
    this.hpHearts.forEach(h => h.destroy())
    this.hpHearts = []

    for (let i = 0; i < max; i++) {
      const color = i < current ? 0xe74c3c : 0x555555
      const rect = this.add.rectangle(608 + i * 26, 38, 18, 18, color)
        .setStrokeStyle(1, 0x000000)
      this.hpHearts.push(rect)
    }
  }

  shutdown() {
    if (this.gameScene) {
      this.gameScene.events.off('scoreUpdate', null, this)
      this.gameScene.events.off('killUpdate', null, this)
      this.gameScene.events.off('hpUpdate', null, this)
    }
  }
}
