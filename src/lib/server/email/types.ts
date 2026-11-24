export interface EmailMessage {
	to: string;
	/** Visitor's e-mail, so the owner can reply directly. */
	replyTo?: string;
	subject: string;
	text: string;
	html: string;
}

/**
 * E-mail sender adapter: Resend in production (ticket 10), console in dev, memory in tests.
 * `send` rejects when the message could not be sent.
 */
export interface EmailSender {
	send(message: EmailMessage): Promise<void>;
}
