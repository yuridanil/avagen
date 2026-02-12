const { createCanvas } = require('canvas');
const fs = require("fs");

function genImage(number) {
    let w = 96, h = 96;
    let canvas = createCanvas(w, h);
    let ctx = canvas.getContext('2d');
    let buffer;

    for (let n = 0; n < number; n++) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = "#" + Array(3).fill().reduce(e => e + (50 + Math.trunc(Math.random() * 250)).toString(16), '');
            ctx.beginPath();
            ctx.arc(Math.random() * w, Math.random() * h, 10 + Math.random() * 30, 0, 2 * Math.PI);
            ctx.fill();
        }

        buffer = canvas.toBuffer("image/png");
        fs.writeFileSync("./images/pava/" + n + ".png", buffer);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#" + Array(3).fill().reduce(e => e + (50 + Math.trunc(Math.random() * 250)).toString(16), '');
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, w / 2 - 4, 0, 2 * Math.PI);
        ctx.fill();

        ctx.fillStyle = "#" + Array(3).fill().reduce(e => e + (16 + Math.trunc(Math.random() * 134)).toString(16), '');
        ctx.beginPath();
        ctx.arc(w / 3, h / 3, w / 10, 0, 2 * Math.PI);
        ctx.arc(w / 3 * 2, h / 3, w / 10, 0, 2 * Math.PI);
        ctx.fill();

        buffer = canvas.toBuffer("image/png");
        fs.writeFileSync("./images/uava/" + n + ".png", buffer);

    }

}

genImage(100);