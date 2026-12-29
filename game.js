const canvas = document.getElementById("gameCanvas")
const ctx = canvas.getContext("2d")
ctx.imageSmoothingEnabled = false
const width = canvas.width
const height = canvas.height
const ground_y = 152
const net_x = width/2
const net_top = 112
ctx.fillStyle = "#259e23"
ctx.fillRect(21, 20, width - 42, height - 38)
ctx.fillStyle = "#ffffff"
ctx.fillRect(net_x - 1, 0, 2, height)
ctx.fillRect(0, 20, width, ground_y - 154)
ctx.fillRect(0, 163, width, ground_y - 154)
ctx.fillRect(20, 0, 2, height)
ctx.fillRect(298, 0, 2, height)
ctx.fillRect(21, 90, 96, 2)
ctx.fillRect(201, 90, 97, 2)
ctx.fillRect(117, 0, 2, 180)
ctx.fillRect(199, 0, 2, 180)
