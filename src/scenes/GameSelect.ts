import Phaser from 'phaser';
import { W } from '../core/dims';
import { sfx } from '../core/sfx';
import { journeyOrder, journeys, progress } from '../core/stages';
import { journeyStars } from '../core/save';
import { INK, button, panel, txt } from '../core/ui';

const CARD_COLORS = [0xd9d6ff, 0xffe3b8, 0xd4f5c9, 0xcdeeff, 0xf3e3ff, 0xf1e0c8];

/** Pick a world (chapter of the notes). */
export class GameSelect extends Phaser.Scene {
  constructor() { super('GameSelect'); }

  create(): void {
    this.cameras.main.setBackgroundColor(0x1b1f4b);
    this.cameras.main.fadeIn(300, 27, 31, 75);
    for (let i = 0; i < 60; i++) {
      const s = this.add.circle(Phaser.Math.Between(0, W), Phaser.Math.Between(0, 1536), Phaser.Math.Between(2, 5), 0xffffff, Phaser.Math.FloatBetween(0.2, 0.8));
      this.tweens.add({ targets: s, alpha: 0.1, duration: Phaser.Math.Between(800, 2400), yoyo: true, repeat: -1 });
    }
    txt(this, W / 2, 170, 'Izberi svet!', 130, { color: '#ffffff', stroke: '#5a3a22', sw: 16 });

    // Two rows of three cards
    const cw = 600;
    const ch = 500;
    const gap = 40;
    journeyOrder.forEach((id, i) => {
      const j = journeys[id];
      const x = W / 2 + ((i % 3) - 1) * (cw + gap);
      const y = i < 3 ? 560 : 1090;
      const stars = journeyStars(id, j.stages.length);
      const max = j.stages.length * 3;
      const bg = panel(this, cw, ch, CARD_COLORS[i], { r: 48, sw: 10 });
      const icon = this.add.text(0, -140, j.icon, { fontSize: '130px' }).setOrigin(0.5);
      const name = txt(this, 0, -10, j.title, 46, { color: INK, wrap: cw - 40 });
      const blurb = txt(this, 0, 85, j.blurb, 28, { color: '#7a5a3a', wrap: cw - 60, bold: false });
      const star = this.add.image(-70, 160, 'star').setScale(0.45);
      const cnt = txt(this, 40, 160, `${stars}/${max}`, 48, { color: INK });
      const bar = this.add.graphics();
      bar.fillStyle(0x000000, 0.15).fillRoundedRect(-170, 205, 340, 22, 11);
      if (stars > 0) bar.fillStyle(0x5dd39e, 1).fillRoundedRect(-170, 205, 340 * (stars / max), 22, 11);
      const card = this.add.container(x, y, [bg, icon, name, blurb, star, cnt, bar]);
      card.setSize(cw, ch).setInteractive();
      this.tweens.add({ targets: icon, y: -160, duration: 700 + i * 150, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
      card.once('pointerdown', () => {
        sfx.pop();
        this.tweens.add({
          targets: card, scale: 0.94, duration: 90, yoyo: true,
          onComplete: () => { progress.journey = id; this.scene.start('StageMap'); },
        });
      });
    });

    button(this, 260, 1420, '◀ Nazaj', () => this.scene.start('Title'), { w: 380, h: 120, size: 52, fill: 0x8f7bff, pulse: false });
  }
}
