// Audited user-host transport. tools/network-gate.mjs checks this source and its call shape.
import { requestUrl } from 'obsidian';
import { buildApiPath, normalizeHost, parseIssueUrl } from './core';

export function requestEnterpriseIssue(host: string, issueUrl: string, token: string) {
	const origin = normalizeHost(host);
	const parsed = parseIssueUrl(issueUrl, origin);
	const cleanToken = typeof token === 'string' ? token.trim() : '';
	if (!origin || !parsed.ok || !cleanToken || /[\r\n]/.test(token)) throw new Error('Blocked Enterprise issue request. Check the host, issue URL and token.');
	const checked = {
		enterpriseIssueUrl: origin + buildApiPath(parsed.part),
		enterpriseIssueHeaders: { Authorization: `Bearer ${cleanToken}`, Accept: 'application/vnd.github+json' },
	};
	return requestUrl({ url: checked.enterpriseIssueUrl, method: 'GET', headers: checked.enterpriseIssueHeaders, throw: false });
}
