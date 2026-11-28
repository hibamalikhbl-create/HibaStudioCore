import React, {useState} from 'react';
import {ProductEdition} from '../data/products';

interface Book3DProps {
  product: ProductEdition;
  index: number;
  bookRef: (el: HTMLDivElement | null) => void;
  shadowRef: (el: HTMLDivElement | null) => void;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>, index: number) => void;
  onPointerEnter: (index: number) => void;
  onPointerLeave: (index: number) => void;
}

const DARK_COVER_IDS = new Set([
  'sage-navy-notebook',
  'black-clean-girl-notebook',
]);

export const Book3D: React.FC<Book3DProps> = ({
  product,
  index,
  bookRef,
  shadowRef,
  onPointerDown,
  onPointerEnter,
  onPointerLeave,
}) => {
  const [imgError, setImgError] = useState(false);
  const isStickerSheet = product.objectType === 'sticker-sheet';
  const isFullBleed = product.coverFit === 'portrait';
  const isLightCover = !DARK_COVER_IDS.has(product.id);

  return (
    <>
      <div
        ref={shadowRef}
        className={`book-shadow ${
          isStickerSheet ? 'book-shadow--sticker-sheet' : ''
        }`}
        aria-hidden="true"
      />
      <div
        ref={bookRef}
        className={`book ${isStickerSheet ? 'book--sticker-sheet' : ''}`}
        data-book-index={index}
        data-object-type={product.objectType || 'book'}
        onPointerDown={(e) => onPointerDown(e, index)}
        onPointerEnter={() => onPointerEnter(index)}
        onPointerLeave={() => onPointerLeave(index)}
        role="button"
        tabIndex={0}
        aria-label={`${product.title} — ${
          isStickerSheet ? '3D Sticker Sheet' : product.category
        }, ${product.isFree ? 'Free' : product.price}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.dispatchEvent(
              new CustomEvent('book-open-key', {bubbles: true, detail: {index}})
            );
          }
        }}
      >
        {isStickerSheet ? (
          /* Flat Rectangular 3D Sticker Sheet Assembly */
          <div className="b3d">
            {/* Matte cardstock backing board */}
            <div
              className="s3d-face s3d-back"
              style={{backgroundColor: product.spineColor}}
            />

            {/* 4 razor-thin rectangular cardstock edges */}
            <div
              className="s3d-face s3d-left"
              style={{backgroundColor: product.spineColor}}
            />
            <div className="s3d-face s3d-right" />
            <div className="s3d-face s3d-top" />
            <div className="s3d-face s3d-bottom" />

            {/* Exposed Sheet 2 underneath when Sheet 1 peels/flips open */}
            <div className="s3d-face s3d-sheet2">
              <div
                className="flex items-center justify-between gap-2 uppercase tracking-[0.12em] font-medium text-[#6d6961] shrink-0"
                style={{fontSize: 'calc(var(--w) * 0.038)'}}
              >
                <span>
                  Sheet 02 · {product.shortTitle}
                </span>
                <span
                  className={
                    product.isFree ? 'font-bold text-[#2a6b3c]' : 'font-semibold'
                  }
                >
                  {product.isFree ? 'FREE PNG' : product.price}
                </span>
              </div>

              {product.interiorImage ? (
                <div className="flex-1 min-h-0 w-full my-[2%] rounded-[4px] overflow-hidden border border-black/8 bg-white flex items-center justify-center p-[2px]">
                  <img
                    src={product.interiorImage}
                    alt={`${product.shortTitle} sheet 2 preview`}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-contain select-none"
                  />
                </div>
              ) : (
                <p
                  className="my-auto leading-[1.45] opacity-75"
                  style={{fontSize: 'calc(var(--w) * 0.05)'}}
                >
                  {product.note}
                </p>
              )}

              <div
                className="flex items-center justify-between text-[#6d6961] shrink-0"
                style={{fontSize: 'calc(var(--w) * 0.036)'}}
              >
                <span>{product.compatibility}</span>
                <span>{product.handle}</span>
              </div>
            </div>

            {/* Front Vinyl Sticker Sheet + Peel Back Face */}
            <div className="s3d-face s3d-front-wrap">
              <div
                className="s3d-front"
                style={{backgroundColor: product.coverColor}}
              >
                <div className="s3d-cv">
                  <div className="s3d-peel-corner" />
                  <div className="s3d-sheen" />

                  {imgError ? (
                    <div className="w-full h-full flex flex-col justify-between p-[7%] text-[#141414]">
                      <span
                        className="uppercase tracking-widest opacity-65"
                        style={{fontSize: 'calc(var(--w) * 0.044)'}}
                      >
                        Sticker Sheet
                      </span>
                      <span
                        className="font-display font-bold leading-tight"
                        style={{fontSize: 'calc(var(--w) * 0.095)'}}
                      >
                        {product.shortTitle}
                      </span>
                      <span
                        className="opacity-70"
                        style={{fontSize: 'calc(var(--w) * 0.045)'}}
                      >
                        {product.handle}
                      </span>
                    </div>
                  ) : (
                    <div className="w-full h-full flex flex-col justify-between gap-[3%] p-[4.5%] text-[#181816]">
                      <div className="flex items-center justify-between gap-2 shrink-0">
                        <span
                          className="uppercase tracking-[0.14em] font-medium opacity-70 truncate"
                          style={{fontSize: 'calc(var(--w) * 0.038)'}}
                        >
                          {product.gumroadOrder
                            ? `GUMROAD #0${product.gumroadOrder} · STICKER PACK`
                            : 'FREE STICKER SHEET'}
                        </span>
                        <span
                          className={`font-bold tabular-nums shrink-0 pr-3 ${
                            product.isFree
                              ? 'text-[#2a6b3c] tracking-wider'
                              : ''
                          }`}
                          style={{fontSize: 'calc(var(--w) * 0.048)'}}
                        >
                          {product.isFree ? 'FREE' : product.price}
                        </span>
                      </div>

                      {/* Full uncropped horizontal sticker sheet frame */}
                      <div className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden rounded-[5px] bg-white shadow-sm ring-1 ring-black/10 p-[2px]">
                        <img
                          src={product.image}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          draggable={false}
                          onError={() => setImgError(true)}
                          className="w-full h-full object-contain object-center select-none block"
                        />
                      </div>

                      <div className="flex items-baseline justify-between gap-2 shrink-0">
                        <span
                          className="font-display font-semibold tracking-tight truncate"
                          style={{fontSize: 'calc(var(--w) * 0.064)'}}
                        >
                          {product.shortTitle}
                        </span>
                        <span
                          className="opacity-65 shrink-0 truncate"
                          style={{fontSize: 'calc(var(--w) * 0.038)'}}
                        >
                          {product.pagesLabel}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Reverse backing of Sheet 1 when flipped open */}
              <div
                className="s3d-inside"
                style={{
                  backgroundColor: product.endpaperColor,
                  color: product.endpaperTextColor,
                }}
              >
                <div
                  className="uppercase tracking-[0.16em] opacity-65"
                  style={{fontSize: 'calc(var(--w) * 0.038)'}}
                >
                  Die-Cut Vinyl Sheet · Transparent PNG
                </div>
                <div
                  className="border border-current/25 p-[0.65em] rounded-[4px]"
                  style={{fontSize: 'calc(var(--w) * 0.046)'}}
                >
                  <div className="font-display font-semibold">
                    {product.shortTitle}
                  </div>
                  <div className="opacity-75 mt-0.5">
                    {product.compatibility} · {product.handle}
                  </div>
                </div>
                <div
                  className="opacity-60 tabular-nums"
                  style={{fontSize: 'calc(var(--w) * 0.038)'}}
                >
                  {product.isFree
                    ? 'Free Community Pack'
                    : `Gumroad #0${product.gumroadOrder} · ${product.price}`}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Standard Hardcover 3D Book Assembly */
          <div className="b3d">
            {/* Back cover */}
            <div
              className="b3d-face b3d-back"
              style={{backgroundColor: product.spineColor}}
            />

            {/* Spine */}
            <div
              className="b3d-face b3d-spine"
              style={{
                backgroundColor: product.spineColor,
                color: product.spineTextColor,
              }}
            >
              <span
                className="font-display font-semibold uppercase tracking-widest whitespace-nowrap"
                style={{
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                  fontSize: 'calc(var(--w) * 0.04)',
                  opacity: 0.85,
                }}
              >
                {product.shortTitle}
              </span>
            </div>

            {/* Fore-edge, top, and bottom page edges */}
            <div className="b3d-face b3d-fore" />
            <div className="b3d-face b3d-top" />
            <div className="b3d-face b3d-bottom" />

            {/* First inside page */}
            <div className="b3d-face b3d-page1">
              <div className="min-h-0 flex flex-col">
                <div
                  className="uppercase tracking-[0.14em] font-medium opacity-60 flex items-center justify-between gap-2"
                  style={{fontSize: 'calc(var(--w) * 0.042)'}}
                >
                  <span className="truncate">
                    {product.gumroadOrder
                      ? `GUMROAD #0${product.gumroadOrder}`
                      : product.category}
                  </span>
                  {product.isFree && (
                    <span className="font-bold text-[#2a6b3c] opacity-100">
                      FREE
                    </span>
                  )}
                </div>
                <h3
                  className="font-display font-semibold tracking-tight leading-[1.06] mt-[0.28em]"
                  style={{fontSize: 'calc(var(--w) * 0.088)'}}
                >
                  {product.shortTitle}
                </h3>

                {product.interiorImage ? (
                  <div className="mt-[0.45em] rounded-[3px] overflow-hidden border border-black/10 bg-white flex-1 min-h-0 flex items-center justify-center p-[2px]">
                    <img
                      src={product.interiorImage}
                      alt={`${product.shortTitle} inside preview`}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="w-full h-full max-h-[calc(var(--w)*0.56)] object-contain select-none"
                    />
                  </div>
                ) : (
                  <p
                    className="leading-[1.45] opacity-75 mt-[0.55em] line-clamp-5"
                    style={{fontSize: 'calc(var(--w) * 0.052)'}}
                  >
                    {product.note}
                  </p>
                )}
              </div>

              <div
                className="border-t border-black/10 pt-[0.45em] flex items-end justify-between gap-2 shrink-0"
                style={{fontSize: 'calc(var(--w) * 0.044)'}}
              >
                <div>
                  <div className="font-semibold">{product.creator}</div>
                  <div className="opacity-60">{product.compatibility}</div>
                </div>
                <div className="text-right tabular-nums">
                  <div
                    className={`font-semibold ${
                      product.isFree ? 'text-[#2a6b3c]' : ''
                    }`}
                  >
                    {product.isFree ? 'Free' : product.price}
                  </div>
                  <div className="opacity-60">{product.pagesLabel}</div>
                </div>
              </div>
            </div>

            {/* Front cover + inner endpaper */}
            <div className="b3d-face b3d-front-wrap">
              <div
                className="b3d-front"
                style={{backgroundColor: product.coverColor}}
              >
                <div className="b3d-cv">
                  <div className="b3d-hinge" />
                  <div className="b3d-sheen" />

                  {imgError ? (
                    <div
                      className="w-full h-full flex flex-col justify-between p-[8%]"
                      style={{
                        color: isLightCover ? '#141414' : '#f4f1ea',
                      }}
                    >
                      <span
                        className="uppercase tracking-widest opacity-65"
                        style={{fontSize: 'calc(var(--w) * 0.048)'}}
                      >
                        {product.category}
                      </span>
                      <span
                        className="font-display font-bold leading-tight"
                        style={{fontSize: 'calc(var(--w) * 0.11)'}}
                      >
                        {product.shortTitle}
                      </span>
                      <span
                        className="opacity-70"
                        style={{fontSize: 'calc(var(--w) * 0.05)'}}
                      >
                        {product.handle}
                      </span>
                    </div>
                  ) : isFullBleed ? (
                    <img
                      src={product.image}
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-center select-none"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col justify-between gap-[4%] p-[6.5%] pl-[8.5%]"
                      style={{
                        color: isLightCover ? '#181816' : '#f7f4ec',
                      }}
                    >
                      <div className="flex items-center justify-between gap-1 shrink-0">
                        <span
                          className="uppercase tracking-[0.12em] font-medium opacity-70 truncate"
                          style={{fontSize: 'calc(var(--w) * 0.042)'}}
                        >
                          {product.gumroadOrder
                            ? `LIVE #0${product.gumroadOrder}`
                            : product.category}
                        </span>
                        <span
                          className={`font-bold tabular-nums shrink-0 ${
                            product.isFree
                              ? 'text-[#2a6b3c] tracking-wider'
                              : ''
                          }`}
                          style={{fontSize: 'calc(var(--w) * 0.052)'}}
                        >
                          {product.isFree ? 'FREE' : product.price}
                        </span>
                      </div>

                      {/* Full uncropped artwork frame */}
                      <div className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden rounded-[4px] shadow-sm ring-1 ring-black/10 bg-white p-[3px]">
                        <img
                          src={product.image}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          draggable={false}
                          onError={() => setImgError(true)}
                          className="w-full h-full object-contain object-center select-none block"
                        />
                      </div>

                      <div className="shrink-0">
                        <div
                          className="font-display font-semibold leading-[1.08] tracking-tight line-clamp-2"
                          style={{fontSize: 'calc(var(--w) * 0.084)'}}
                        >
                          {product.shortTitle}
                        </div>
                        <div
                          className="opacity-65 mt-[0.2em] truncate"
                          style={{fontSize: 'calc(var(--w) * 0.042)'}}
                        >
                          {product.pagesLabel} · {product.handle}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Inside endpaper */}
              <div
                className="b3d-inside"
                style={{
                  backgroundColor: product.endpaperColor,
                  color: product.endpaperTextColor,
                }}
              >
                <div
                  className="uppercase tracking-[0.18em] opacity-60"
                  style={{fontSize: 'calc(var(--w) * 0.042)'}}
                >
                  Ex Libris
                </div>
                <div
                  className="border border-current/25 p-[0.7em] rounded-[3px]"
                  style={{fontSize: 'calc(var(--w) * 0.048)'}}
                >
                  <div className="font-display font-semibold">
                    {product.creator}
                  </div>
                  <div className="opacity-75 mt-0.5">{product.handle}</div>
                </div>
                <div
                  className="opacity-55 tabular-nums"
                  style={{fontSize: 'calc(var(--w) * 0.042)'}}
                >
                  {product.isFree
                    ? 'Free Gumroad Edition'
                    : product.liveOnGumroad
                      ? `Gumroad #0${product.gumroadOrder} · ${product.price}`
                      : `Studio Edition · ${product.year}`}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
