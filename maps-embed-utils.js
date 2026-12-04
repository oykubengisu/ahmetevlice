/**
 * Google Maps kısa / paylaşım linklerini iframe embed URL'sine çevirir.
 * maps.app.goo.gl iframe içinde açılamaz (X-Frame-Options).
 */
(function (global) {
    const CLINIC_COORDS = '37.0486361,35.1976777';

    function toGoogleMapsEmbedUrl(mapUrl, addressFallback) {
        const raw = String(mapUrl || '').trim();
        if (!raw) return '';

        if (raw.includes('/maps/embed') || (/google\.com\/maps/i.test(raw) && raw.includes('output=embed'))) {
            return raw;
        }

        const addressQuery = addressFallback
            ? encodeURIComponent(String(addressFallback).replace(/\s+/g, ' ').trim())
            : CLINIC_COORDS;

        if (/maps\.app\.goo\.gl|goo\.gl\/maps/i.test(raw)) {
            return `https://www.google.com/maps?q=${addressQuery}&hl=tr&z=16&output=embed`;
        }

        const coordMatch = raw.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
        if (coordMatch) {
            return `https://www.google.com/maps?q=${coordMatch[1]},${coordMatch[2]}&hl=tr&z=16&output=embed`;
        }

        if (/google\.com\/maps/i.test(raw)) {
            return `https://www.google.com/maps?q=${addressQuery}&hl=tr&z=16&output=embed`;
        }

        return raw;
    }

    global.MapsEmbedUtils = { toGoogleMapsEmbedUrl };
})(typeof window !== 'undefined' ? window : global);