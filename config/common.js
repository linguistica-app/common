import merge from 'deepmerge';

const base = {
	auth: {
		authority: 'https://cognito-idp.us-east-1.amazonaws.com/us-east-1_xfluFQCk9',
		client_id: '13t2jd78rru6lss5upqa7k37b2',
		response_type: 'code',
		scope: 'email openid',
	},
};

const development = {
	api: {
		endpoint: 'http://localhost:6969',
	},
	auth: {
		base_uri: 'http://localhost:5173',
		redirect_uri: 'http://localhost:5173/auth/callback',
		silent_redirect_uri: 'http://localhost:5173/auth/silent',
	},
};

const production = {
	api: {
		endpoint: 'https://linguistica.app/api',
	},
	auth: {
		base_uri: 'https://linguistica.app',
		redirect_uri: 'https://linguistica.app/auth/callback',
		silent_redirect_uri: 'https://linguistica.app/auth/silent',
	},
};

const active = process.env.NODE_ENV === 'production' ? production : development;

export const common = merge(base, active);
