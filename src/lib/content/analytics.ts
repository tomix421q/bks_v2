// Cookie-less visitor statistics (Umami, self-hosted). The script URL and website ID are public:
// they sit in the HTML of every page. `shareUrl` is the read-only dashboard link for the owner
// (Umami > website settings > Share); anyone who has it can see the statistics.
export const UMAMI = {
	scriptUrl: 'https://umamii.zilka-tomas.com/script.js',
	websiteId: '057a0247-5acf-4207-a8b1-6ad3304cb488',
	shareUrl: 'https://umamii.zilka-tomas.com/share/ys91OuyEYCXqmVQq'
} as const;
