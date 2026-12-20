import { motion } from 'framer-motion';
import type { StickerConfig } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';

interface StickerLayerProps {
  stickers: StickerConfig[];
}

export function StickerLayer({ stickers }: StickerLayerProps) {
  return (
    <div className="sticker-layer" aria-label="Interactive decorative stickers">
      {stickers.map((sticker) => (
        <motion.button
          key={sticker.id}
          id={sticker.id}
          type="button"
          className="sticker-item"
          style={{
            width: sticker.width,
            top: sticker.top,
            bottom: sticker.bottom,
            left: sticker.left,
            right: sticker.right,
            zIndex: sticker.zIndex ?? 7,
          }}
          initial={{ rotate: sticker.initialRotate, scale: 0.88, opacity: 0 }}
          animate={{ rotate: sticker.initialRotate, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.15 }}
          whileHover={{
            scale: 1.12,
            rotate: sticker.initialRotate + (sticker.initialRotate >= 0 ? 7 : -7),
            zIndex: 30,
          }}
          whileTap={{ scale: 0.92 }}
          drag={sticker.draggable}
          dragMomentum={false}
          dragElastic={0.18}
          onDragStart={() => {
            soundEngine.unlock();
            soundEngine.play(sticker.sound);
          }}
          onClick={() => {
            soundEngine.unlock();
            soundEngine.play(sticker.sound);
          }}
          aria-label={`${sticker.alt} — interactive sticker`}
          data-cursor={sticker.draggable ? 'DRAG ME' : 'PRESS'}
        >
          <img
            src={sticker.src}
            alt={sticker.alt}
            draggable={false}
            className="sticker-img"
          />
        </motion.button>
      ))}
    </div>
  );
}
