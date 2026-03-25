class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Game' })
  }

  init(data) {
    this.currentStage = data.stage || 1
    this.score = data.score || 0
    const idx = Math.min(this.currentStage - 1, STAGE_CONFIG.length - 1)
    this.stageConfig = STAGE_CONFIG[idx]
    this.zombiesKilled = 0
    this.zombiesToKill = this.stageConfig.zombieCount
    this.zombiesSpawned = 0
    this.gameActive = false
  }

  create() {
    this._createBackground()
    this._createPlayer()
    this._createBulletGroup()
    this._createZombieGroup()
    this._setupCollisions()
    this._setupInput()

    this.gameActive = true
    this._startSpawner()
    this.scene.launch('UI', { scene: this })
  }

  // ---- Setup ----

  _createBackground() {
    this.add.tileSprite(0, 0, 800, 600, 'tile').setOrigin(0, 0)
  }

  _createPlayer() {
    this.player = new Player(this, 400, 300)
    this.add.existing(this.player)
    this.physics.add.existing(this.player)
    this.player.init()

    this.player.on('shoot', (x, y, rotation) => this._fireBullet(x, y, rotation))
  }

  _createBulletGroup() {
    this.bullets = this.physics.add.group()
  }

  _createZombieGroup() {
    this.zombies = this.physics.add.group({
      classType: Zombie,
      runChildUpdate: true,
      maxSize: 60
    })
  }

  _setupCollisions() {
    this.physics.add.overlap(
      this.bullets, this.zombies,
      this._onBulletHitZombie, null, this
    )
    this.physics.add.overlap(
      this.player, this.zombies,
      this._onZombieHitPlayer, null, this
    )
  }

  _setupInput() {
    this.wasd = {
      up:    this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      down:  this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      left:  this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    }
  }

  _startSpawner() {
    this.spawnTimer = this.time.addEvent({
      delay: this.stageConfig.spawnInterval,
      callback: this._spawnZombie,
      callbackScope: this,
      loop: true
    })
  }

  // ---- Spawning ----

  _spawnZombie() {
    if (!this.gameActive || this.zombiesSpawned >= this.stageConfig.zombieCount) {
      if (this.spawnTimer) this.spawnTimer.remove()
      return
    }

    const pos = this._randomEdgePosition()
    const zombie = this.zombies.get(pos.x, pos.y, 'zombie')
    if (!zombie) return

    zombie.setActive(true).setVisible(true)
    zombie.body.reset(pos.x, pos.y)
    zombie.setup(this.stageConfig, this.player)
    this.zombiesSpawned++
  }

  _randomEdgePosition() {
    const pad = 40
    const side = Phaser.Math.Between(0, 3)
    switch (side) {
      case 0: return { x: Phaser.Math.Between(0, 800), y: -pad }
      case 1: return { x: Phaser.Math.Between(0, 800), y: 600 + pad }
      case 2: return { x: -pad,       y: Phaser.Math.Between(0, 600) }
      default: return { x: 800 + pad, y: Phaser.Math.Between(0, 600) }
    }
  }

  // ---- Shooting ----

  _fireBullet(x, y, rotation) {
    const bullet = this.bullets.create(x, y, 'bullet')
    if (!bullet) return
    bullet.setDepth(8)
    bullet.setCircle(5)
    this.physics.velocityFromRotation(rotation, 550, bullet.body.velocity)
  }

  _removeOffscreenBullets() {
    this.bullets.getChildren().forEach(b => {
      if (b.active && (b.x < -60 || b.x > 860 || b.y < -60 || b.y > 660)) {
        b.destroy()
      }
    })
  }

  // ---- Collision Handlers ----

  _onBulletHitZombie(bullet, zombie) {
    if (!bullet.active || !zombie.active) return

    bullet.destroy()

    const isDead = zombie.takeDamage()
    if (isDead) this._killZombie(zombie)
  }

  _killZombie(zombie) {
    this.zombies.killAndHide(zombie)
    zombie.body.reset(0, 0)

    this.zombiesKilled++
    this.score += this.stageConfig.scorePerKill

    this.events.emit('scoreUpdate', this.score)
    this.events.emit('killUpdate', this.zombiesKilled, this.zombiesToKill)

    // Check remaining zombies when all have been spawned
    if (this.zombiesKilled >= this.zombiesToKill) {
      this._stageComplete()
    }
  }

  _onZombieHitPlayer(player, zombie) {
    if (!player.active || !zombie.active) return

    const damaged = player.takeDamage()
    if (!damaged) return

    this.events.emit('hpUpdate', player.currentHP, player.maxHP)

    // Camera shake on hit
    this.cameras.main.shake(150, 0.008)

    if (player.isDead()) this._gameOver()
  }

  // ---- State Transitions ----

  _stageComplete() {
    if (!this.gameActive) return
    this.gameActive = false

    this.time.delayedCall(800, () => {
      this.scene.stop('UI')
      this.scene.start('StageComplete', {
        stage: this.currentStage,
        score: this.score
      })
    })
  }

  _gameOver() {
    if (!this.gameActive) return
    this.gameActive = false

    this.time.delayedCall(800, () => {
      this.scene.stop('UI')
      this.scene.start('GameOver', {
        score: this.score,
        stage: this.currentStage
      })
    })
  }

  // ---- Update ----

  update(time) {
    if (!this.gameActive) return
    this.player.update(this.wasd, this.input.activePointer, time)
    this._removeOffscreenBullets()
  }
}
