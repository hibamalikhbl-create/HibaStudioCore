import React, {useEffect, useState} from 'react';
import {ProductEdition} from '../data/products';

interface MiniBookProps {
  products: ProductEdition[];
  onShuffle: () => void;
}

export const MiniBook: React.FC<MiniBookProps> = ({products, onShuffle}) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const frontIdx =
    step % 2 === 0 ? step % products.length : (step - 1) % products.length;
  const backIdx =
    step % 2 === 1 ? step % products.length : (step + 1) % products.length;

  const frontProduct = products[frontIdx];
  const backProduct = products[backIdx];

  return (
    <button
      type="button"
      onClick={onShuffle}
      title="Click to shuffle shelf"
      aria-label="Shuffle orbiting editions"
      className="mini-book-wrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] rounded-sm"
    >
      <span
        className="mini-book-card block"
        style={{transform: `rotateY(${step * 180}deg)`}}
      >
        <span
          className="mini-book-face"
          style={{backgroundColor: frontProduct.coverColor}}
        >
          <img
            src={frontProduct.image}
            alt={frontProduct.title}
            referrerPolicy="no-referrer"
            draggable={false}
            className={`w-full h-full ${
              frontProduct.coverFit === 'portrait'
                ? 'object-cover'
                : 'object-contain bg-white p-0.5'
            }`}
          />
        </span>
        <span
          className="mini-book-face back"
          style={{backgroundColor: backProduct.coverColor}}
        >
          <img
            src={backProduct.image}
            alt={backProduct.title}
            referrerPolicy="no-referrer"
            draggable={false}
            className={`w-full h-full ${
              backProduct.coverFit === 'portrait'
                ? 'object-cover'
                : 'object-contain bg-white p-0.5'
            }`}
          />
        </span>
      </span>
    </button>
  );
};
