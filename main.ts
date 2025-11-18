controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    hero,
    [img`
        . . . . . . . 4 4 . . . . . . . 
        . . . . . f 4 4 4 4 f . . . . . 
        . . . . f 5 5 5 5 5 5 f . . . . 
        . . . f 5 1 1 1 5 1 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . f f 5 5 5 5 5 5 5 5 f f . . 
        . f 5 5 5 f 5 5 5 5 f 5 5 5 f . 
        . . f f f 3 f f f f 3 f f f . . 
        . . . f d b 3 3 3 3 b d f . . . 
        . . f d d f 3 3 3 3 f d d f . . 
        . . . f f f b 3 3 b f f f . . . 
        . . . . f 3 3 b b 3 3 f . . . . 
        . . . . f 3 3 3 3 3 3 f . . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 4 . . . . . . . 
        . . . . . f 4 4 4 4 f . . . . . 
        . . . . f 5 5 5 5 5 5 f . . . . 
        . . . f 5 1 1 1 5 1 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . f f 5 5 5 5 5 5 5 5 f f . . 
        . f 5 5 5 f 5 5 5 5 f 5 5 5 f . 
        . . f f f 3 f f f f b f f f . . 
        . . . f d f 3 3 3 3 d d f . . . 
        . . . . f 3 b 3 3 f d d f . . . 
        . . . . f 3 3 b b 3 f f . . . . 
        . . . . f f 3 3 f f . . . . . . 
        . . . . . . f f . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 4 . . . . . . . 
        . . . . . f 4 4 4 4 f . . . . . 
        . . . . f 5 5 5 5 5 5 f . . . . 
        . . . f 5 1 1 1 5 1 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . f f 5 5 5 5 5 5 5 5 f f . . 
        . f 5 5 5 f 5 5 5 5 f 5 5 5 f . 
        . . f f f b f f f f 3 f f f . . 
        . . . f d d 3 3 3 3 b d f . . . 
        . . . f d d f 3 3 b 3 f . . . . 
        . . . . f f 3 b b 3 3 f . . . . 
        . . . . . . f f 3 3 f f . . . . 
        . . . . . . . . f f . . . . . . 
        `],
    200,
    true
    )
})
controller.down.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    hero,
    [img`
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f f . . . . . 
        . . . . f 1 4 2 4 1 5 f . . . . 
        . . . f 1 5 5 5 5 5 1 5 f . . . 
        . . . f 5 5 f f f f 5 1 f . . . 
        . . . f 5 f f d d f f 5 f . . . 
        . . f 5 f d f d d f d f 5 f . . 
        . . f 5 f d 3 d d 3 d f 5 f . . 
        . . f 5 5 f d d d d f 5 5 f . . 
        . f 5 5 f 3 f f f f 3 f 5 5 f . 
        . . f f d 3 b 3 3 b 3 d f f . . 
        . . f d d f 3 b b 3 f d d f . . 
        . . . f f 3 3 3 3 3 3 f f . . . 
        . . . f 3 3 b 3 3 b 3 3 f . . . 
        . . . f f f f f f f f f f . . . 
        . . . . . f f . . f f . . . . . 
        `,img`
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f f . . . . . 
        . . . . f 1 4 2 4 1 5 f . . . . 
        . . . f 1 5 5 5 5 5 1 5 f . . . 
        . . . f 5 5 f f f f 5 1 f . . . 
        . . . f 5 f f d d f f 5 f . . . 
        . . f 5 f d f d d f d f 5 f . . 
        . . f 5 f d 3 d d 3 d f 5 f . . 
        . . f 5 5 f d d d d f 5 5 f . . 
        . f 5 5 f 3 f f f f 3 f 5 5 f . 
        . . f f 3 3 b 3 3 b 3 d f f . . 
        . . . f d f 3 b b 3 f f d f . . 
        . . . f d f 3 3 3 3 3 f f . . . 
        . . . f f 3 b 3 3 b 3 3 f . . . 
        . . . . f f f f f f f f f . . . 
        . . . . . . . . . f f . . . . . 
        `,img`
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f f . . . . . 
        . . . . f 1 4 2 4 1 5 f . . . . 
        . . . f 1 5 5 5 5 5 1 5 f . . . 
        . . . f 5 5 f f f f 5 1 f . . . 
        . . . f 5 f f d d f f 5 f . . . 
        . . f 5 f d f d d f d f 5 f . . 
        . . f 5 f d 3 d d 3 d f 5 f . . 
        . . f 5 5 f d d d d f 5 5 f . . 
        . f 5 5 f 3 f f f f 3 f 5 5 f . 
        . . f f d 3 b 3 3 b 3 3 f f . . 
        . . f d f f 3 b b 3 f d f . . . 
        . . . f f 3 3 3 3 3 f d f . . . 
        . . . f 3 3 b 3 3 b 3 f f . . . 
        . . . f f f f f f f f f . . . . 
        . . . . . f f . . . . . . . . . 
        `],
    200,
    false
    )
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    hero,
    [img`
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f . . . . . . 
        . . . . f 5 2 4 4 5 f . . . . . 
        . . . f 5 5 5 5 1 5 5 f . . . . 
        . . . f 5 5 5 5 5 1 5 f . . . . 
        . . . f d f d 5 5 5 1 f . . . . 
        . . . f d f d 5 5 5 5 f f . . . 
        . . . f d 3 d d 5 5 5 f 5 f . . 
        . . . . f d d d f f 5 f f . . . 
        . . . . . f f b 3 f 5 5 5 f . . 
        . . . . f b 3 3 f f f f f . . . 
        . . . . f 3 3 f d f . . . . . . 
        . . . . . f 3 f d f . . . . . . 
        . . . . f 3 b 3 f d f . . . . . 
        . . . . f f 3 3 f f . . . . . . 
        . . . . . . f f f . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 . 4 . . . . . . 
        . . . . . . f 4 4 4 f . . . . . 
        . . . . . f 5 2 4 4 5 f . . . . 
        . . . . f 5 5 5 5 1 5 5 f . . . 
        . . . . f 5 5 5 5 5 1 5 f . . . 
        . . . . f d f d 5 5 5 1 f . . . 
        . . . . f d f d 5 5 5 5 f f . . 
        . . . . f d 3 d d 5 5 5 f 6 f . 
        . . . . . f d d d f f 5 f f . . 
        . . . . . . f f 3 3 f f 5 5 f . 
        . . . . . f d d d d f f f f . . 
        . . . . . f d d d f 3 f . . . . 
        . . . . . . f f f d b 3 f . . . 
        . . . . . f f f 3 3 f f . . . . 
        . . . . . f f f f f f f . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 . 4 . . . . . . 
        . . . . . . f 4 4 4 f . . . . . 
        . . . . . f 5 2 4 4 5 f . . . . 
        . . . . f 5 5 5 5 1 5 5 f . . . 
        . . . . f 5 5 5 5 5 1 5 f . . . 
        . . . . f d f d 5 5 5 1 f . . . 
        . . . . f d f d 5 5 5 5 f f . . 
        . . . . f d 3 d d 5 5 5 f 5 f . 
        . . . . . f d d d f f 5 f f . . 
        . . . . . . f f 3 3 f f 5 5 f . 
        . . . . . f b 3 3 d d f f f . . 
        . . . . . f 3 3 3 f d d f . . . 
        . . . . . . f 3 b f f f . . . . 
        . . . . . f 3 3 3 3 f . . . . . 
        . . . . . . f f f f f . . . . . 
        `],
    200,
    true
    )
})
controller.right.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    hero,
    [img`
        . . . . . . . 4 . 4 . . . . . . 
        . . . . . . f 4 4 4 f . . . . . 
        . . . . . f 5 4 4 2 5 f . . . . 
        . . . . f 5 5 1 5 5 5 5 f . . . 
        . . . . f 5 1 5 5 5 5 5 f . . . 
        . . . . f 1 5 5 5 d f d f . . . 
        . . . f f 5 5 5 5 d f d f . . . 
        . . f 5 f 5 5 5 d d 3 d f . . . 
        . . . f f 5 f f d d d f . . . . 
        . . f 5 5 5 f 3 b f f . . . . . 
        . . . f f f f f 3 3 b f . . . . 
        . . . . . . f d f 3 3 f . . . . 
        . . . . . . f d f 3 f . . . . . 
        . . . . . f d f 3 b 3 f . . . . 
        . . . . . . f f 3 3 f f . . . . 
        . . . . . . . f f f . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f . . . . . . 
        . . . . f 5 4 4 2 5 f . . . . . 
        . . . f 5 5 1 5 5 5 5 f . . . . 
        . . . f 5 1 5 5 5 5 5 f . . . . 
        . . . f 1 5 5 5 d f d f . . . . 
        . . f f 5 5 5 5 d f d f . . . . 
        . f 5 f 5 5 5 d d 3 d f . . . . 
        . . f f 5 f f d d d f . . . . . 
        . f 5 5 f f 3 3 f f . . . . . . 
        . . f f f f d d d d f . . . . . 
        . . . . f 3 f d d d f . . . . . 
        . . . f 3 b d f f f . . . . . . 
        . . . . f f 3 3 f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f . . . . . . 
        . . . . f 5 4 4 2 5 f . . . . . 
        . . . f 5 5 1 5 5 5 5 f . . . . 
        . . . f 5 1 5 5 5 5 5 f . . . . 
        . . . f 1 5 5 5 d f d f . . . . 
        . . f f 5 5 5 5 d f d f . . . . 
        . f 5 f 5 5 5 d d 3 d f . . . . 
        . . f f 5 f f d d d f . . . . . 
        . f 5 5 f f 3 3 f f . . . . . . 
        . . f f f d d 3 3 b f . . . . . 
        . . . f d d f 3 3 3 f . . . . . 
        . . . . f f f b 3 f . . . . . . 
        . . . . . f 3 3 3 3 f . . . . . 
        . . . . . f f f f f . . . . . . 
        `],
    200,
    false
    )
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    hero,
    [img`
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f . . . . . . 
        . . . . f 5 2 4 4 5 f . . . . . 
        . . . f 5 5 5 5 1 5 5 f . . . . 
        . . . f 5 5 5 5 5 1 5 f . . . . 
        . . . f d f d 5 5 5 1 f . . . . 
        . . . f d f d 5 5 5 5 f f . . . 
        . . . f d 3 d d 5 5 5 f 5 f . . 
        . . . . f d d d f f 5 f f . . . 
        . . . . . f f b 3 f 5 5 5 f . . 
        . . . . f b 3 3 f f f f f . . . 
        . . . . f 3 3 f d f . . . . . . 
        . . . . . f 3 f d f . . . . . . 
        . . . . f 3 b 3 f d f . . . . . 
        . . . . f f 3 3 f f . . . . . . 
        . . . . . . f f f . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 . 4 . . . . . . 
        . . . . . . f 4 4 4 f . . . . . 
        . . . . . f 5 2 4 4 5 f . . . . 
        . . . . f 5 5 5 5 1 5 5 f . . . 
        . . . . f 5 5 5 5 5 1 5 f . . . 
        . . . . f d f d 5 5 5 1 f . . . 
        . . . . f d f d 5 5 5 5 f f . . 
        . . . . f d 3 d d 5 5 5 f 6 f . 
        . . . . . f d d d f f 5 f f . . 
        . . . . . . f f 3 3 f f 5 5 f . 
        . . . . . f d d d d f f f f . . 
        . . . . . f d d d f 3 f . . . . 
        . . . . . . f f f d b 3 f . . . 
        . . . . . f f f 3 3 f f . . . . 
        . . . . . f f f f f f f . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 . 4 . . . . . . 
        . . . . . . f 4 4 4 f . . . . . 
        . . . . . f 5 2 4 4 5 f . . . . 
        . . . . f 5 5 5 5 1 5 5 f . . . 
        . . . . f 5 5 5 5 5 1 5 f . . . 
        . . . . f d f d 5 5 5 1 f . . . 
        . . . . f d f d 5 5 5 5 f f . . 
        . . . . f d 3 d d 5 5 5 f 5 f . 
        . . . . . f d d d f f 5 f f . . 
        . . . . . . f f 3 3 f f 5 5 f . 
        . . . . . f b 3 3 d d f f f . . 
        . . . . . f 3 3 3 f d d f . . . 
        . . . . . . f 3 b f f f . . . . 
        . . . . . f 3 3 3 3 f . . . . . 
        . . . . . . f f f f f . . . . . 
        `],
    200,
    false
    )
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    hero,
    [img`
        . . . . . . . 4 . 4 . . . . . . 
        . . . . . . f 4 4 4 f . . . . . 
        . . . . . f 5 4 4 2 5 f . . . . 
        . . . . f 5 5 1 5 5 5 5 f . . . 
        . . . . f 5 1 5 5 5 5 5 f . . . 
        . . . . f 1 5 5 5 d f d f . . . 
        . . . f f 5 5 5 5 d f d f . . . 
        . . f 5 f 5 5 5 d d 3 d f . . . 
        . . . f f 5 f f d d d f . . . . 
        . . f 5 5 5 f 3 b f f . . . . . 
        . . . f f f f f 3 3 b f . . . . 
        . . . . . . f d f 3 3 f . . . . 
        . . . . . . f d f 3 f . . . . . 
        . . . . . f d f 3 b 3 f . . . . 
        . . . . . . f f 3 3 f f . . . . 
        . . . . . . . f f f . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f . . . . . . 
        . . . . f 5 4 4 2 5 f . . . . . 
        . . . f 5 5 1 5 5 5 5 f . . . . 
        . . . f 5 1 5 5 5 5 5 f . . . . 
        . . . f 1 5 5 5 d f d f . . . . 
        . . f f 5 5 5 5 d f d f . . . . 
        . f 5 f 5 5 5 d d 3 d f . . . . 
        . . f f 5 f f d d d f . . . . . 
        . f 5 5 f f 3 3 f f . . . . . . 
        . . f f f f d d d d f . . . . . 
        . . . . f 3 f d d d f . . . . . 
        . . . f 3 b d f f f . . . . . . 
        . . . . f f 3 3 f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f . . . . . . 
        . . . . f 5 4 4 2 5 f . . . . . 
        . . . f 5 5 1 5 5 5 5 f . . . . 
        . . . f 5 1 5 5 5 5 5 f . . . . 
        . . . f 1 5 5 5 d f d f . . . . 
        . . f f 5 5 5 5 d f d f . . . . 
        . f 5 f 5 5 5 d d 3 d f . . . . 
        . . f f 5 f f d d d f . . . . . 
        . f 5 5 f f 3 3 f f . . . . . . 
        . . f f f d d 3 3 b f . . . . . 
        . . . f d d f 3 3 3 f . . . . . 
        . . . . f f f b 3 f . . . . . . 
        . . . . . f 3 3 3 3 f . . . . . 
        . . . . . f f f f f . . . . . . 
        `],
    200,
    true
    )
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    otherSprite.destroy(effects.disintegrate, 100)
    music.magicWand.play()
    info.changeScoreBy(1)
    if (info.score() > 3) {
        Tiempo = 7000
    } else {
        if (info.score() > 6) {
            Tiempo = 200
        } else {
            if (info.score() > 8) {
                Tiempo = 50
            }
        }
    }
})
controller.up.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    hero,
    [img`
        . . . . . . . 4 4 . . . . . . . 
        . . . . . f 4 4 4 4 f . . . . . 
        . . . . f 5 5 5 5 5 5 f . . . . 
        . . . f 5 1 1 1 5 1 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . f f 5 5 5 5 5 5 5 5 f f . . 
        . f 5 5 5 f 5 5 5 5 f 5 5 5 f . 
        . . f f f 3 f f f f 3 f f f . . 
        . . . f d b 3 3 3 3 b d f . . . 
        . . f d d f 3 3 3 3 f d d f . . 
        . . . f f f b 3 3 b f f f . . . 
        . . . . f 3 3 b b 3 3 f . . . . 
        . . . . f 3 3 3 3 3 3 f . . . . 
        . . . . . f f f f f f . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 4 . . . . . . . 
        . . . . . f 4 4 4 4 f . . . . . 
        . . . . f 5 5 5 5 5 5 f . . . . 
        . . . f 5 1 1 1 5 1 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . f f 5 5 5 5 5 5 5 5 f f . . 
        . f 5 5 5 f 5 5 5 5 f 5 5 5 f . 
        . . f f f 3 f f f f b f f f . . 
        . . . f d f 3 3 3 3 d d f . . . 
        . . . . f 3 b 3 3 f d d f . . . 
        . . . . f 3 3 b b 3 f f . . . . 
        . . . . f f 3 3 f f . . . . . . 
        . . . . . . f f . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 4 . . . . . . . 
        . . . . . f 4 4 4 4 f . . . . . 
        . . . . f 5 5 5 5 5 5 f . . . . 
        . . . f 5 1 1 1 5 1 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . . f 5 5 5 5 5 5 5 5 f . . . 
        . . f f 5 5 5 5 5 5 5 5 f f . . 
        . f 5 5 5 f 5 5 5 5 f 5 5 5 f . 
        . . f f f b f f f f 3 f f f . . 
        . . . f d d 3 3 3 3 b d f . . . 
        . . . f d d f 3 3 b 3 f . . . . 
        . . . . f f 3 b b 3 3 f . . . . 
        . . . . . . f f 3 3 f f . . . . 
        . . . . . . . . f f . . . . . . 
        `],
    200,
    false
    )
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    hero,
    [img`
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f f . . . . . 
        . . . . f 1 4 2 4 1 5 f . . . . 
        . . . f 1 5 5 5 5 5 1 5 f . . . 
        . . . f 5 5 f f f f 5 1 f . . . 
        . . . f 5 f f d d f f 5 f . . . 
        . . f 5 f d f d d f d f 5 f . . 
        . . f 5 f d 3 d d 3 d f 5 f . . 
        . . f 5 5 f d d d d f 5 5 f . . 
        . f 5 5 f 3 f f f f 3 f 5 5 f . 
        . . f f d 3 b 3 3 b 3 d f f . . 
        . . f d d f 3 b b 3 f d d f . . 
        . . . f f 3 3 3 3 3 3 f f . . . 
        . . . f 3 3 b 3 3 b 3 3 f . . . 
        . . . f f f f f f f f f f . . . 
        . . . . . f f . . f f . . . . . 
        `,img`
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f f . . . . . 
        . . . . f 1 4 2 4 1 5 f . . . . 
        . . . f 1 5 5 5 5 5 1 5 f . . . 
        . . . f 5 5 f f f f 5 1 f . . . 
        . . . f 5 f f d d f f 5 f . . . 
        . . f 5 f d f d d f d f 5 f . . 
        . . f 5 f d 3 d d 3 d f 5 f . . 
        . . f 5 5 f d d d d f 5 5 f . . 
        . f 5 5 f 3 f f f f 3 f 5 5 f . 
        . . f f 3 3 b 3 3 b 3 d f f . . 
        . . . f d f 3 b b 3 f f d f . . 
        . . . f d f 3 3 3 3 3 f f . . . 
        . . . f f 3 b 3 3 b 3 3 f . . . 
        . . . . f f f f f f f f f . . . 
        . . . . . . . . . f f . . . . . 
        `,img`
        . . . . . . 4 . 4 . . . . . . . 
        . . . . . f 4 4 4 f f . . . . . 
        . . . . f 1 4 2 4 1 5 f . . . . 
        . . . f 1 5 5 5 5 5 1 5 f . . . 
        . . . f 5 5 f f f f 5 1 f . . . 
        . . . f 5 f f d d f f 5 f . . . 
        . . f 5 f d f d d f d f 5 f . . 
        . . f 5 f d 3 d d 3 d f 5 f . . 
        . . f 5 5 f d d d d f 5 5 f . . 
        . f 5 5 f 3 f f f f 3 f 5 5 f . 
        . . f f d 3 b 3 3 b 3 3 f f . . 
        . . f d f f 3 b b 3 f d f . . . 
        . . . f f 3 3 3 3 3 f d f . . . 
        . . . f 3 3 b 3 3 b 3 f f . . . 
        . . . f f f f f f f f f . . . . 
        . . . . . f f . . . . . . . . . 
        `],
    200,
    true
    )
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy(effects.coolRadial, 100)
    music.pewPew.play()
    info.changeLifeBy(-1)
})
let bee: Sprite = null
let clover: Sprite = null
let Tiempo = 0
let hero: Sprite = null
scene.setBackgroundImage(assets.image`background`)
hero = sprites.create(assets.image`hero`, SpriteKind.Player)
controller.moveSprite(hero)
hero.setStayInScreen(true)
Tiempo = 750
game.onUpdateInterval(Tiempo, function () {
    clover = sprites.createProjectileFromSide(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . f f f f f . f f f f f . . 
        . . f f 3 3 3 f f f 3 3 3 f f . 
        . . f 3 3 3 3 3 f 3 3 3 3 3 f . 
        . . f 3 3 3 3 3 3 3 1 1 3 3 f . 
        . . f 3 3 3 3 3 3 3 1 1 3 3 f . 
        . . f 3 3 3 3 3 3 3 3 3 3 3 f . 
        . . f f 3 3 3 3 3 3 3 3 3 f f . 
        . . . f f 3 3 3 3 3 3 3 f f . . 
        . . . . f f 3 3 3 3 3 f f . . . 
        . . . . . f f 3 3 3 f f . . . . 
        . . . . . . f f 3 f f . . . . . 
        . . . . . . . f f f . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, randint(-50, 50), randint(-50, 50))
    bee = sprites.createProjectileFromSide(img`
        .......d..d.d.......
        .......d..d.d.......
        ......ffffffff......
        ......f777777f......
        .....ff777777ff.....
        .....f77777777f.....
        .....fff7cccfff.....
        .......f777cf.......
        ......ff777cff......
        .....ff777777ff.....
        ....ff27777777ff....
        ....f7727777727f....
        ..fff7772777277fff..
        ..f77777727277777f..
        ..f77777772777777f..
        ..f77777727277cccf..
        ..f77777277727cccf..
        ..fff772777772cfff..
        ....ff7cccccccff....
        .....ffffffffff.....
        `, randint(-50, 50), randint(-50, 50))
    bee.setKind(SpriteKind.Enemy)
})
