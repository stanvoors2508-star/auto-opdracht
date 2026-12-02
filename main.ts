enum RadioMessage {
    toeter = 18404,
    forward9 = 20353,
    stop9 = 21275,
    links = 30556,
    activeer = 31088,
    rechts = 39515,
    licht = 42954,
    message1 = 49434,
    stop = 61268,
    backword9 = 65289
}
input.onButtonPressed(Button.A, function () {
    radio.sendMessage(RadioMessage.forward9)
})
input.onGesture(Gesture.ScreenUp, function () {
	
})
input.onGesture(Gesture.TiltRight, function () {
    radio.sendMessage(RadioMessage.rechts)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendMessage(RadioMessage.stop9)
})
radio.onReceivedMessage(RadioMessage.backword9, function () {
    Kitronik_Move_Motor.move(Kitronik_Move_Motor.DriveDirections.Reverse, 25)
    basic.pause(100)
})
input.onButtonPressed(Button.B, function () {
    radio.sendMessage(RadioMessage.backword9)
})
radio.onReceivedMessage(RadioMessage.rechts, function () {
    Kitronik_Move_Motor.motorBalance(Kitronik_Move_Motor.SpinDirections.Right, 15)
    basic.pause(100)
})
radio.onReceivedMessage(RadioMessage.stop9, function () {
    Kitronik_Move_Motor.stop()
})
input.onGesture(Gesture.TiltLeft, function () {
    radio.sendMessage(RadioMessage.links)
})
radio.onReceivedMessage(RadioMessage.links, function () {
    Kitronik_Move_Motor.motorBalance(Kitronik_Move_Motor.SpinDirections.Left, 15)
    basic.pause(100)
})
radio.onReceivedMessage(RadioMessage.forward9, function () {
    Kitronik_Move_Motor.move(Kitronik_Move_Motor.DriveDirections.Forward, 25)
    basic.pause(100)
})
radio.onReceivedMessage(RadioMessage.message1, function () {
	
})
radio.setGroup(9)
