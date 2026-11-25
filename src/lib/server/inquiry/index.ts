import { db } from '$lib/server/db';
import { getAdminContent } from '$lib/server/content';
import { emailSender } from '$lib/server/email';
import { createRateLimiter } from '$lib/server/rate-limit';
import { INQUIRY_RATE_LIMIT, inquiryRecipient, submitInquiry, type InquiryResult } from './inquiry';

export type { InquiryResult } from './inquiry';

const limiter = createRateLimiter(INQUIRY_RATE_LIMIT);

/** App-wide wiring of `submitInquiry`: real sender, recipient from the company data, shared limiter. */
export async function receiveInquiry(data: FormData, ip: string): Promise<InquiryResult> {
	const { company } = await getAdminContent(db);
	return submitInquiry(data, ip, {
		sender: emailSender(),
		recipient: inquiryRecipient(company),
		limiter,
		now: Date.now
	});
}
