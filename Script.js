const paddle = document.querySelector('.paddle');
const striker = document.querySelector('.ball');
const gameSection = document.querySelector('.game');

let paddleX = 1250;

let strikerDY = 3;
let strikerDX = 0;
let strikerX = 1250;
let strikerY = 600;

let canStart = false;

let BlockArray = [];

document.addEventListener('keydown', function (e) {
  if ((e.key === 'a' && paddleX > 0) || (e.key === 'A' && paddleX > 0)) {
    paddleX -= 25;
    paddle.style.left = paddleX + 'px';
  } else if (
    (e.key === 'd' && paddleX < 2250) ||
    (e.key === 'D' && paddleX < 2250)
  ) {
    paddleX += 25;
    paddle.style.left = paddleX + 'px';
  }
});

function checkCollision(a, b) {
  const ar = a.getBoundingClientRect();
  const br = b.getBoundingClientRect();

  return (
    ar.left < br.right &&
    br.left < ar.right &&
    ar.top < br.bottom &&
    br.top < ar.bottom
  );
}

function moveBall() {
  strikerX += strikerDX;
  strikerY += strikerDY;
  striker.style.left = strikerX + 'px';
  striker.style.top = strikerY + 'px';

  if (strikerY <= 0) {
    strikerDY *= -1;
  }
  if (strikerY >= 1004) {
    canStart = true;
    strikerX = 1250;
    strikerY = 600;
    strikerDY = 0;
    strikerDX = 0;
  }

  if (strikerX >= 2315) {
    strikerDX *= -1;
  } else if (strikerX <= 0) {
    strikerDX *= -1;
  }

  if (checkCollision(paddle, striker) && strikerDY > 0) {
    let paddleTop = paddle.offsetTop;
    strikerY = paddleTop - striker.offsetHeight;
    let paddleCenter = paddleX + paddle.offsetWidth / 2;
    let strikerCenter = strikerX + striker.offsetWidth / 2;
    let hitPosition = strikerCenter - paddleCenter;
    let maxBounceAngle = Math.PI / 3;
    let bounceAngle = (hitPosition / (paddle.offsetWidth / 2)) * maxBounceAngle;
    let speed = Math.sqrt(strikerDX * strikerDX + strikerDY * strikerDY);

    strikerDX = speed * Math.sin(bounceAngle);
    strikerDY = -speed * Math.cos(bounceAngle);
  }
  requestAnimationFrame(moveBall);
}

document.addEventListener('keydown', function (e) {
  if (e.key === ' ' && canStart === true) {
    canStart = false;
    console.log('SPACEBAR');
    strikerDY = 3;
    strikerDX = 0;
  }
});

const BlockImgs = [
  { img: '01-Breakout-Tiles.png' },
  { img: '03-Breakout-Tiles.png' },
  { img: '05-Breakout-Tiles.png' },
  { img: '07-Breakout-Tiles.png' },
  { img: '09-Breakout-Tiles.png' },
  { img: '11-Breakout-Tiles.png' },
  { img: '13-Breakout-Tiles.png' },
  { img: '15-Breakout-Tiles.png' },
];

function createBlocks() {
  for (let i = 1; i < 5; i++) {
    for (let j = 0; j < 12; j++) {
      const Block = document.createElement('div');
      Block.classList.add('Block');

      Block.style.left = 195 * j + 'px';
      Block.style.top = 49 * i + 'px';

      const b = BlockImgs[Math.floor(Math.random() * BlockImgs.length)];

      Block.style.backgroundImage = `url('${b.img}')`;

      BlockArray.push(Block);
      gameSection.appendChild(Block);
    }
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function BlockCollisonCheck() {
  BlockArray.forEach((Block, i) => {
    if (checkCollision(Block, striker)) {
      Block.style.display = 'none';

      const BlockRect = Block.getBoundingClientRect();
      const strikerRect = striker.getBoundingClientRect();

      const overlapX =
        Math.min(strikerRect.right, BlockRect.right) -
        Math.max(strikerRect.left, BlockRect.left);
      const overlapY =
        Math.min(strikerRect.bottom, BlockRect.bottom) -
        Math.max(strikerRect.top, BlockRect.top);

      //let paddleTop = paddle.offsetTop;
      //strikerY = paddleTop - striker.offsetHeight;
      // let paddleCenter = paddleX + paddle.offsetWidth / 2;
      // let strikerCenter = strikerX + striker.offsetWidth / 2;
      // let hitPosition = strikerCenter - paddleCenter;
      let maxBounceAngle = Math.PI / 3;
      //let bounceAngle = (hitPosition / (paddle.offsetWidth / 2)) * maxBounceAngle;
      let speed = Math.sqrt(strikerDX * strikerDX + strikerDY * strikerDY);
      //strikerDX = speed * Math.sin(bounceAngle);
      //strikerDY = -speed * Math.cos(bounceAngle);

      if (overlapY < overlapX) {
        let blockCenter = BlockRect.left + BlockRect.width / 2;
        let strikerCenter = strikerRect.left + strikerRect.width / 2;
        let hitPosition = strikerCenter - blockCenter;
        hitPosition = clamp(
          hitPosition,
          -BlockRect.width / 2,
          BlockRect.width / 2,
        );
        let bounceAngle =
          (hitPosition / (BlockRect.width / 2)) * maxBounceAngle;
        strikerDX = speed * Math.sin(bounceAngle);
        strikerDY =
          strikerDY > 0
            ? -Math.abs(speed * Math.cos(bounceAngle))
            : Math.abs(speed * Math.cos(bounceAngle));
        strikerY += strikerDY > 0 ? 2 : -2;
        console.log('Hit (overlapY)');
      } else {
        let blockCenter = BlockRect.top + BlockRect.height / 2;
        let strikerCenter = strikerRect.top + strikerRect.height / 2;
        let hitPosition = strikerCenter - blockCenter;
        hitPosition = clamp(
          hitPosition,
          -BlockRect.width / 2,
          BlockRect.width / 2,
        );
        let bounceAngle =
          (hitPosition / (BlockRect.height / 2)) * maxBounceAngle;
        strikerDY = speed * Math.sin(bounceAngle);
        strikerDX =
          strikerDX > 0
            ? -Math.abs(speed * Math.cos(bounceAngle))
            : Math.abs(speed * Math.cos(bounceAngle));
        strikerX += strikerDX > 0 ? 2 : -2;
        console.log('Hit (overlapX)');
      }
    }
  });
  requestAnimationFrame(BlockCollisonCheck);
}

moveBall();
createBlocks();
BlockCollisonCheck();
