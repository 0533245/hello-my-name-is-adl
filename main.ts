basic.forever(function () {
    basic.showLeds(`
        . # # # .
        . . # . .
        . # # # .
        . . . . .
        . . . . .
        `)
    led.unplot(0, 0)
    music.play(music.stringPlayable("B B C A C5 G D A ", 120), music.PlaybackMode.UntilDone)
    radio.setGroup(1)
})
