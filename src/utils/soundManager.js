import { Howl } from 'howler'; // howler is a js library used for playing sounds.

export const sounds = {
  bgMusic: new Howl({
    src: ['/sounds/chessbg.mp3'],
    loop: true,
    volume: 0.2,
  })
};
