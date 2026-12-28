import {
    ClipboardCheck,
    QrCode,
    ShieldCheck,
    Wallet,
    Wifi,
} from 'lucide-react';
import { useMemo, useState, type PointerEvent } from 'react';

type CardType = 'intake' | 'payment' | 'wifi';
type PrintSize = 'a6' | 'a5' | 'a4';

interface CardPreset {
    id: CardType;
    label: string;
    badge: string;
    accentColor: string;
    headline: string;
    instruction: string;
    footer: string;
    badgeBgClass: string;
}

const CARD_PRESETS: Record<CardType, CardPreset> = {
    intake: {
        id: 'intake',
        label: 'Client Intake & Waiver',
        badge: 'Client Intake',
        accentColor: '#059669',
        headline: 'Scan for Client Intake & Waiver',
        instruction:
            'Open your phone camera to share contact details, sensitivities, and signed RA 10173 consent before your visit.',
        footer: 'QR code stays the same even when intake questions are updated.',
        badgeBgClass: 'bg-emerald-600',
    },
    payment: {
        id: 'payment',
        label: 'QRPh / GCash Payment',
        badge: 'QRPh / GCash',
        accentColor: '#0284c7',
        headline: 'Scan to Pay via QRPh',
        instruction:
            'Compatible with GCash, Maya, and InstaPay banking apps. Please show confirmation at reception.',
        footer: 'Exact EMVCo / CRC16 merchant payload preserved byte-for-byte.',
        badgeBgClass: 'bg-sky-600',
    },
    wifi: {
        id: 'wifi',
        label: 'Guest Wi-Fi',
        badge: 'Guest Wi-Fi',
        accentColor: '#0f766e',
        headline: 'Connect to Guest Wi-Fi',
        instruction:
            'Point your camera at the code to join the guest network automatically while waiting.',
        footer: 'Ask the front desk if you need help connecting your device.',
        badgeBgClass: 'bg-teal-700',
    },
};

const PRINT_SIZES: Record<
    PrintSize,
    { label: string; dimensions: string; maxWidthClass: string }
> = {
    a6: {
        label: 'A6 Desk Stand',
        dimensions: '105 × 148 mm',
        maxWidthClass: 'max-w-[268px]',
    },
    a5: {
        label: 'A5 Counter Sheet',
        dimensions: '148 × 210 mm',
        maxWidthClass: 'max-w-[312px]',
    },
    a4: {
        label: 'A4 Wall Poster',
        dimensions: '210 × 297 mm',
        maxWidthClass: 'max-w-[360px]',
    },
};

const QR_SIZE = 21;

function isInFinderRegion(row: number, col: number): boolean {
    const topLeft = row <= 7 && col <= 7;
    const topRight = row <= 7 && col >= QR_SIZE - 8;
    const bottomLeft = row >= QR_SIZE - 8 && col <= 7;
    return topLeft || topRight || bottomLeft;
}

function getFinderCell(row: number, col: number): boolean {
    const localR = row >= QR_SIZE - 7 ? row - (QR_SIZE - 7) : row;
    const localC = col >= QR_SIZE - 7 ? col - (QR_SIZE - 7) : col;

    if (localR < 0 || localR > 6 || localC < 0 || localC > 6) {
        return false;
    }

    const onOuterBorder =
        localR === 0 || localR === 6 || localC === 0 || localC === 6;
    const inInnerCore =
        localR >= 2 && localR <= 4 && localC >= 2 && localC <= 4;

    return onOuterBorder || inInnerCore;
}

function hashSeed(input: string): number {
    let hash = 2166136261;
    for (let i = 0; i < input.length; i++) {
        hash ^= input.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

function buildQrMatrix(seedText: string): boolean[][] {
    let state = hashSeed(seedText) || 0x9e3779b9;
    const nextBit = (): boolean => {
        state ^= state << 13;
        state ^= state >>> 17;
        state ^= state << 5;
        return (state >>> 0) % 100 < 52;
    };

    const matrix: boolean[][] = Array.from({ length: QR_SIZE }, () =>
        Array.from({ length: QR_SIZE }, () => false),
    );

    for (let row = 0; row < QR_SIZE; row++) {
        for (let col = 0; col < QR_SIZE; col++) {
            // Keep a crisp 5x5 white center opening for the card emblem badge.
            if (row >= 8 && row <= 12 && col >= 8 && col <= 12) {
                matrix[row][col] = false;
                continue;
            }

            if (isInFinderRegion(row, col)) {
                const insideFinder =
                    (row <= 6 && col <= 6) ||
                    (row <= 6 && col >= QR_SIZE - 7) ||
                    (row >= QR_SIZE - 7 && col <= 6);
                matrix[row][col] = insideFinder
                    ? getFinderCell(row, col)
                    : false;
                continue;
            }

            // Timing patterns on row 6 and col 6.
            if (row === 6) {
                matrix[row][col] = col % 2 === 0;
                continue;
            }
            if (col === 6) {
                matrix[row][col] = row % 2 === 0;
                continue;
            }

            matrix[row][col] = nextBit();
        }
    }

    return matrix;
}

export default function QrDeskCardDemo() {
    const [businessName, setBusinessName] = useState('Sola Hair & Wellness');
    const [cardType, setCardType] = useState<CardType>('payment');
    const [printSize, setPrintSize] = useState<PrintSize>('a6');
    const [tilt, setTilt] = useState<{ rx: number; ry: number }>({
        rx: 0,
        ry: 0,
    });

    const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== 'mouse') {
            return;
        }
        if (
            typeof window === 'undefined' ||
            !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        const normX = (event.clientX - rect.left) / rect.width - 0.5;
        const normY = (event.clientY - rect.top) / rect.height - 0.5;
        const maxDeg = 3.5;
        setTilt({
            rx: Number((-normY * maxDeg * 2).toFixed(2)),
            ry: Number((normX * maxDeg * 2).toFixed(2)),
        });
    };

    const handleCardPointerLeave = () => {
        if (tilt.rx !== 0 || tilt.ry !== 0) {
            setTilt({ rx: 0, ry: 0 });
        }
    };

    const preset = CARD_PRESETS[cardType];
    const sizeSpec = PRINT_SIZES[printSize];
    const displayBusinessName = businessName.trim() || 'Sola Hair & Wellness';

    const qrModules = useMemo(() => {
        const matrix = buildQrMatrix(`${cardType}:${displayBusinessName}`);
        const rects: Array<{ x: number; y: number }> = [];
        for (let row = 0; row < QR_SIZE; row++) {
            for (let col = 0; col < QR_SIZE; col++) {
                if (matrix[row][col]) {
                    rects.push({ x: col, y: row });
                }
            }
        }
        return rects;
    }, [cardType, displayBusinessName]);

    const toggleClass = (active: boolean) =>
        [
            'min-h-11 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors sm:text-sm',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
            active
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-700/90 bg-slate-900/90 text-slate-300 hover:border-slate-600 hover:bg-slate-800 hover:text-slate-100',
        ].join(' ');

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#090d16]/75 px-4 py-3.5 sm:px-6">
                <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                        <QrCode className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                        <h3 className="text-base font-semibold text-slate-50">
                            QR Studio Desk Card Demo
                        </h3>
                        <p className="text-xs text-slate-400">
                            Preview print-ready desk standees for client intake
                            waivers, QRPh / GCash payments, and guest Wi-Fi.
                        </p>
                    </div>
                </div>
                <span className="rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    Vector SVG · Print ready
                </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-800/90 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                <div className="min-w-0 space-y-5 p-4 sm:p-6 lg:col-span-5">
                    <div className="space-y-1.5">
                        <label
                            htmlFor="qr-business-name"
                            className="block text-sm font-medium text-slate-200"
                        >
                            Business name
                        </label>
                        <input
                            id="qr-business-name"
                            name="businessName"
                            autoComplete="off"
                            type="text"
                            maxLength={60}
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            placeholder="Sola Hair & Wellness"
                            className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                        />
                    </div>

                    <div className="space-y-2">
                        <p
                            id="qr-type-label"
                            className="text-sm font-medium text-slate-200"
                        >
                            Card type
                        </p>
                        <div
                            role="group"
                            aria-labelledby="qr-type-label"
                            className="grid grid-cols-1 gap-2"
                        >
                            {(Object.keys(CARD_PRESETS) as CardType[]).map(
                                (typeKey) => {
                                    const item = CARD_PRESETS[typeKey];
                                    const isActive = cardType === typeKey;
                                    return (
                                        <button
                                            key={typeKey}
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => setCardType(typeKey)}
                                            className={toggleClass(isActive)}
                                        >
                                            <span className="flex items-center gap-2">
                                                {typeKey === 'intake' && (
                                                    <ClipboardCheck
                                                        className="h-4 w-4 shrink-0"
                                                        aria-hidden="true"
                                                    />
                                                )}
                                                {typeKey === 'payment' && (
                                                    <Wallet
                                                        className="h-4 w-4 shrink-0"
                                                        aria-hidden="true"
                                                    />
                                                )}
                                                {typeKey === 'wifi' && (
                                                    <Wifi
                                                        className="h-4 w-4 shrink-0"
                                                        aria-hidden="true"
                                                    />
                                                )}
                                                <span>{item.label}</span>
                                            </span>
                                        </button>
                                    );
                                },
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <p
                            id="qr-size-label"
                            className="text-sm font-medium text-slate-200"
                        >
                            Print size
                        </p>
                        <div
                            role="group"
                            aria-labelledby="qr-size-label"
                            className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3"
                        >
                            {(Object.keys(PRINT_SIZES) as PrintSize[]).map(
                                (sizeKey) => {
                                    const spec = PRINT_SIZES[sizeKey];
                                    const isActive = printSize === sizeKey;
                                    return (
                                        <button
                                            key={sizeKey}
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() =>
                                                setPrintSize(sizeKey)
                                            }
                                            className={[
                                                'min-h-11 rounded-lg border px-2.5 py-2 text-center text-xs font-medium transition-colors',
                                                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
                                                isActive
                                                    ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                                                    : 'border-slate-700/90 bg-slate-900/90 text-slate-300 hover:border-slate-600 hover:bg-slate-800 hover:text-slate-100',
                                            ].join(' ')}
                                        >
                                            <span className="block">
                                                {spec.label}
                                            </span>
                                            <span className="mt-0.5 block font-mono text-[10px] opacity-80">
                                                {spec.dimensions}
                                            </span>
                                        </button>
                                    );
                                },
                            )}
                        </div>
                    </div>

                    <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5">
                        <div className="flex items-start gap-2.5">
                            <ShieldCheck
                                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                                aria-hidden="true"
                            />
                            <div className="space-y-1">
                                <p className="text-xs font-semibold text-emerald-300">
                                    Upload-to-regenerate QRPh / GCash decoder
                                </p>
                                <p className="text-xs leading-relaxed text-slate-300">
                                    Upload your existing merchant QR image and
                                    Folix decodes then regenerates a sharp
                                    vector standee—preserving the exact EMVCo /
                                    CRC16 payload bytes so banking and e-wallet
                                    checksums stay intact.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="min-w-0 bg-[#0b1120] p-4 sm:p-6 lg:col-span-7">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-300">
                            Live printable desk card preview
                        </span>
                        <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                            {sizeSpec.label} · {sizeSpec.dimensions}
                        </span>
                    </div>

                    <div className="flex items-center justify-center py-1">
                        <article
                            onPointerMove={handleCardPointerMove}
                            onPointerLeave={handleCardPointerLeave}
                            aria-label={`${preset.label} printable desk card preview for ${displayBusinessName}`}
                            style={{
                                transform:
                                    tilt.rx !== 0 || tilt.ry !== 0
                                        ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                                        : 'perspective(900px) rotateX(0deg) rotateY(0deg)',
                            }}
                            className={[
                                'print-document-preview mx-auto w-full max-w-full overflow-hidden rounded-xl border border-slate-300 bg-white text-slate-900 shadow-xl shadow-black/50 transition-[max-width,transform] duration-300 ease-out will-change-transform motion-reduce:transform-none motion-reduce:transition-none',
                                sizeSpec.maxWidthClass,
                            ].join(' ')}
                        >
                            <div
                                className="h-2.5 w-full"
                                style={{ backgroundColor: preset.accentColor }}
                            />

                            <div className="flex flex-col items-center gap-4 px-5 py-6 text-center">
                                <div className="w-full space-y-2">
                                    <p className="truncate text-sm font-bold tracking-tight text-slate-900">
                                        {displayBusinessName}
                                    </p>

                                    <span
                                        className={[
                                            'inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-semibold tracking-wide text-white',
                                            preset.badgeBgClass,
                                        ].join(' ')}
                                    >
                                        {preset.badge}
                                    </span>

                                    <h4 className="pt-0.5 text-lg leading-tight font-bold break-words text-slate-950">
                                        {preset.headline}
                                    </h4>

                                    <p className="mx-auto max-w-[240px] text-xs leading-relaxed text-slate-600">
                                        {preset.instruction}
                                    </p>
                                </div>

                                <div className="relative inline-flex items-center justify-center rounded-xl border-2 border-slate-200 bg-white p-3 shadow-xs">
                                    <svg
                                        viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`}
                                        role="img"
                                        aria-label={`Sample QR graphic for ${preset.label}`}
                                        shapeRendering="crispEdges"
                                        className="h-36 w-36 sm:h-40 sm:w-40"
                                    >
                                        <rect
                                            x={-1}
                                            y={-1}
                                            width={QR_SIZE + 2}
                                            height={QR_SIZE + 2}
                                            fill="#ffffff"
                                        />
                                        {qrModules.map((mod) => (
                                            <rect
                                                key={`${mod.x}-${mod.y}`}
                                                x={mod.x}
                                                y={mod.y}
                                                width={1}
                                                height={1}
                                                fill="#0f172a"
                                            />
                                        ))}
                                    </svg>

                                    <div
                                        className="pointer-events-none absolute flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm"
                                        style={{ color: preset.accentColor }}
                                        aria-hidden="true"
                                    >
                                        {cardType === 'intake' && (
                                            <ClipboardCheck className="h-5 w-5" />
                                        )}
                                        {cardType === 'payment' && (
                                            <Wallet className="h-5 w-5" />
                                        )}
                                        {cardType === 'wifi' && (
                                            <Wifi className="h-5 w-5" />
                                        )}
                                    </div>
                                </div>

                                {cardType === 'wifi' && (
                                    <div className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left font-mono text-[11px] text-slate-700">
                                        <div className="flex justify-between gap-2">
                                            <span className="text-slate-600">
                                                Network:
                                            </span>
                                            <span className="truncate font-semibold text-slate-900">
                                                GuestWiFi-5G
                                            </span>
                                        </div>
                                        <div className="mt-0.5 flex justify-between gap-2">
                                            <span className="text-slate-600">
                                                Security:
                                            </span>
                                            <span className="font-semibold text-slate-900">
                                                WPA2 · Auto-join
                                            </span>
                                        </div>
                                    </div>
                                )}

                                <p className="w-full border-t border-slate-200 pt-3 text-[11px] leading-snug break-words text-slate-600">
                                    {preset.footer}
                                </p>
                            </div>
                        </article>
                    </div>

                    <p className="mt-4 text-center text-xs text-slate-400">
                        Illustrative QR pattern for preview only. Live cards
                        generated inside Folix encode your business’s verified
                        intake link, Wi-Fi credentials, or exact QRPh payload.
                    </p>
                </div>
            </div>
        </div>
    );
}
