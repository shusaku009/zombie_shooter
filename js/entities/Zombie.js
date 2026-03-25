class Zombie extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'zombie')
    this.hp = 1
    this.moveSpeed = 60
    this.scoreValue = 10
    this.targetPlayer = null
  }

  setup(config, player) {
    this.hp = config.zombieHP
    this.moveSpeed = config.zombieSpeed
    this.scoreValue = config.scorePerKill
    this.targetPlayer = player
    this.setCircle(16, 4, 4)
    this.setDepth(5)
    this.setAlpha(1)
    this.clearTint()
  }

  update() {
    if (!this.active || !this.targetPlayer || !this.targetPlayer.active) return

    const angle = Phaser.Math.Angle.Between(
      this.x, this.y,
      this.targetPlayer.x, this.targetPlayer.y
    )
    this.setRotation(angle)
    this.setVelocity(
      Math.cos(angle) * this.moveSpeed,
      Math.sin(angle) * this.moveSpeed
    )
  }

  takeDamage() {
    this.hp -= 1
    this.setTint(0xff4444)
    this.scene.time.delayedCall(80, () => {
      if (this.active) this.clearTint()
    })
    return this.hp <= 0
  }
}
