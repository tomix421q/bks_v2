// Error texts the server shows to the owner (images and uploads). Kept here, not in server code.

/** An image could not be stored (disk or database failure). */
export const SAVE_FAILED = 'Fotku sa nepodarilo uložiť. Skúste to prosím znova.';

export const IMAGE_ERRORS = {
	unsupported: 'Tento súbor sa nepodarilo načítať. Nahrajte fotku vo formáte JPEG, PNG alebo WebP.',
	tooLarge: (maxMb: number) => `Súbor je príliš veľký. Najväčšia povolená veľkosť je ${maxMb} MB.`
};

/** 404 body of the `/uploads/...` route. */
export const FILE_NOT_FOUND = 'Súbor sa nenašiel.';
