/**
 * Galeri medya türü (görsel / PDF) yardımcıları
 */
(function (global) {
    function getMediaKind(item) {
        if (!item) return 'image';
        if (item.mediaType === 'pdf' || item.mediaType === 'image') {
            return item.mediaType;
        }
        const mime = String(item.type || '').toLowerCase();
        if (mime === 'application/pdf' || mime.includes('pdf')) return 'pdf';
        if (/\.pdf$/i.test(String(item.name || ''))) return 'pdf';
        return 'image';
    }

    function isPdfMedia(item) {
        return getMediaKind(item) === 'pdf';
    }

    function stripMediaExtension(filename) {
        if (!filename) return '';
        return String(filename).replace(/\.(pdf|jpe?g|png|gif|webp|bmp|svg)$/i, '');
    }

    global.GalleryMediaUtils = {
        getMediaKind,
        isPdfMedia,
        stripMediaExtension
    };
})(typeof window !== 'undefined' ? window : this);
