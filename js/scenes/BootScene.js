class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Boot' })
  }

  create() {
    this._createPlayerTexture()
    this._createZombieTexture()
    this._createBulletTexture()
    this._createTileTexture()
    this.scene.start('Menu')
  }

  _createPlayerTexture() {
    const g = this.make.graphics({ add: false })
    // Body
    g.fillStyle(0x2ecc71)
    g.fillCircle(20, 20, 18)
    // Gun barrel (points right = 0 deg)
    g.fillStyle(0x27ae60)
    g.fillRect(18, 15, 20, 10)
    // Center dot
    g.fillStyle(0x1a8a4a)
    g.fillCircle(20, 20, 7)
    g.generateTexture('player', 40, 40)
    g.destroy()
  }

  _createZombieTexture() {
    const g = this.make.graphics({ add: false })
    // Body
    g.fillStyle(0x5d8a5e)
    g.fillCircle(20, 20, 18)
    // Eyes
    g.fillStyle(0xff2200)
    g.fillCircle(13, 15, 4)
    g.fillCircle(27, 15, 4)
    // Mouth
    g.fillStyle(0x222222)
    g.fillRect(12, 25, 16, 4)
    g.generateTexture('zombie', 40, 40)
    g.destroy()
  }

  _createBulletTexture() {
    const g = this.make.graphics({ add: false })
    g.fillStyle(0xf1c40f)
    g.fillCircle(5, 5, 5)
    g.generateTexture('bullet', 10, 10)
    g.destroy()
  }

  _createTileTexture() {
    const g = this.make.graphics({ add: false })
    g.fillStyle(0x252535)
    g.fillRect(0, 0, 64, 64)
    g.lineStyle(1, 0x303045, 1)
    g.strokeRect(0, 0, 64, 64)
    g.generateTexture('tile', 64, 64)
    g.destroy()
  }
}
