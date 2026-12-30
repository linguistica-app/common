import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';
import merge from 'deepmerge';
import { common } from './common.js';

const sm = new SecretsManagerClient();

const getSecret = async (name) => {
	const secret = await sm.send(
		new GetSecretValueCommand({
			SecretId: name,
		}),
	);

	return JSON.parse(secret.SecretString);
};

const base = {
	db: {
		database: 'linguistica',
		port: 5432,
	},
};

const development = {
	db: {
		user: 'postgres',
		password: 'password',
		host: 'localhost',
	},
	api: {
		specFilePath: '../api/typespec/schema/openapi.yaml',
	},
};

const production = {
	db: await getSecret('linguistica/db/credentials'),
	api: {
		specFilePath: './api/openapi.yaml',
	},
};

const active = process.env.NODE_ENV === 'production' ? production : development;

export const config = merge(merge(base, active), common);
