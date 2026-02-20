export function drawSprite(ctx, sprite, palette, px, py, scale = 3) {

    for (let y = 0; y < sprite.length; y++) {
        for (let x = 0; x < sprite[y].length; x++) {

            const colorIndex = sprite[y][x];
            if (colorIndex === -1) continue;

            ctx.fillStyle = palette[colorIndex];

            ctx.fillRect(
                px + x * scale,
                py + y * scale,
                scale,
                scale
            );
        }
    }
}