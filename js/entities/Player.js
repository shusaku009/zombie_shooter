class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player')
    this.maxHP = 5
    this.currentHP = 5
    this.speed = 200
    this.nextShotTime = 0
    this.shotInterval = 300
    this.isInvincible = false
  }

  init() {
    this.setCollideWorldBounds(true)
    this.setDepth(10)
    this.setCircle(16, 4, 4)
  }

  update(wasd, pointer, time) {
    this._handleMovement(wasd)
    this._aimAt(pointer)
    this._handleShooting(pointer, time)
  }

  _handleMovement(wasd) {
    const dx = (wasd.left.isDown ? -1 : 0) + (wasd.right.isDown ? 1 : 0)
    const dy = (wasd.up.isDown ? -1 : 0) + (wasd.down.isDown ? 1 : 0)

    if (dx !== 0 && dy !== 0) {
      const s = this.speed / Math.SQRT2
      this.setVelocity(dx * s, dy * s)
    } else {
      this.setVelocity(dx * this.speed, dy * this.speed)
    }
  }

  _aimAt(pointer) {
    const angle = Phaser.Math.Angle.Between(this.x, this.y, pointer.worldX, pointer.worldY)
    this.setRotation(angle)
  }

  _handleShooting(pointer, time) {
    if (pointer.isDown && time > this.nextShotTime) {
      this.nextShotTime = time + this.shotInterval
      this.emit('shoot', this.x, this.y, this.rotation)
    }
  }

  takeDamage() {
    if (this.isInvincible) return false

    this.currentHP = Math.max(0, this.currentHP - 1)
    this.isInvincible = true

    this.scene.tweens.add({
      targets: this,
      alpha: 0.2,
      duration: 80,
      yoyo: true,
      repeat: 5,
      onComplete: () => {
        if (this.active) {
          this.setAlpha(1)
          this.isInvincible = false
        }
      }
    })

    return true
  }

  isDead() {
    return this.currentHP <= 0
  }
}
