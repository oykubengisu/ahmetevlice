/**
 * Google Maps kısa / paylaşım linklerini iframe embed URL'sine çevirir.
 * maps.app.goo.gl iframe içinde açılamaz (X-Frame-Options).
 */
(function (global) {
    const CLINIC_MAP_EMBED =
        'https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d101899.87890629878!2d35.19767769608386!3d37.04863610154919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1zw4fEsW5hcmzEsSBNYWhhbGxlc2ksIFppeWFwYcWfYSBCdWx2YXLEsSwgVGF5ZnVuIEFwYXJ0bWFuxLEsIE5vOiA1OC8xLCAwMTE0MCBTZXloYW4vQWRhbmE!5e0!3m2!1str!2str!4v1796376054540!5m2!1str!2str';

    const CLINIC_COORDS = '37.0486361,35.1976777';

    function extractMapSrc(input) {
        let raw = String(input || '').trim();
        const iframeMatch = raw.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
        if (iframeMatch) raw = iframeMatch[1];
        return raw.trim();
    }

    function toGoogleMapsEmbedUrl(mapUrl, addressFallback) {
        const raw = extractMapSrc(mapUrl);
        if (!raw) return '';

        if (raw.includes('/maps/embed') || (/google\.com\/maps/i.test(raw) && raw.includes('output=embed'))) {
            return raw;
        }

        const addressQuery = addressFallback
            ? encodeURIComponent(String(addressFallback).replace(/\s+/g, ' ').trim())
            : CLINIC_COORDS;

        if (/maps\.app\.goo\.gl|goo\.gl\/maps/i.test(raw)) {
            return CLINIC_MAP_EMBED;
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

    global.MapsEmbedUtils = { toGoogleMapsEmbedUrl, CLINIC_MAP_EMBED };
})(typeof window !== 'undefined' ? window : global);