const canvas = document.getElementById("gameCanvas")
const ctx = canvas.getContext("2d")

const playerImg = new Image()
playerImg.src = "Player1.png"

const playerImg2 = new Image()
playerImg2.src = "Player2.png"

let loadedCount = 0
function onImageLoad() {
  loadedCount++
  if (loadedCount === 2) startGame()
  }
playerImg.onload = onImageLoad
playerImg2.onload = onImageLoad

function startGame() {
    console.log("images loaded")

    const players = [
        {x: 80, y: 120, w: 10, h: 10, img: playerImg,
            keys: {up: "w", down: "s", left: "a", right: "d"},
        leftwall: 0,
         rightwall: net_x - 1},
        {x: 240, y: 120, w: 10, h: 10, img: playerImg2,
            keys: {up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight"},
        leftwall: net_x + 1, 
        rightwall: width},
    ]

    function loop() {
        for (const p of players) {
            if (keys[p.keys.up]) p.y -= 2
            if (keys[p.keys.down]) p.y += 2
            if (keys[p.keys.left]) p.x -= 2
            if (keys[p.keys.right]) p.x += 2

            if (p.x < p.leftwall) p.x = p.leftwall
            if (p.x > p.rightwall - p.w) p.x = p.rightwall - p.w
            if (p.y < 0) p.y = 0
            if (p.y + p.h > height) p.y = height - p.h
        }
        ctx.clearRect(0, 0, width, height)
        drawCourt()
        for (const p of players) ctx.drawImage(p.img, p.x, p.y, p.w, p.h)

            requestAnimationFrame(loop)
    }
    loop()
}

ctx.imageSmoothingEnabled = false

const width = canvas.width
const height = canvas.height
const ground_y = 152
const net_x = width/2
const net_top = 112

const keys = {}

window.addEventListener("keydown", (e) => { keys[e.key]= true })
window.addEventListener("keyup", (e) => { keys[e.key]= false })

function drawCourt() {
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
}