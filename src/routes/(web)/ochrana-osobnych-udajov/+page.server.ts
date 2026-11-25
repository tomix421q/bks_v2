import { db } from '$lib/server/db';
import { getAdminContent } from '$lib/server/content';
import { COMPANY } from '$lib/content/site';
import type { PrivacyController } from '$lib/content/privacy';
import type { PageServerLoad } from './$types';

// The privacy notice names the controller with the stored company details (address, IČO), which
// the public company data does not carry.
export const load: PageServerLoad = async () => {
	const { company } = await getAdminContent(db);
	const controller: PrivacyController = {
		name: COMPANY.name,
		address: company.address.trim(),
		companyId: company.companyId.trim(),
		email: company.inquiryEmail.trim() || company.email.trim(),
		phone: company.phone.trim()
	};
	return { controller };
};
