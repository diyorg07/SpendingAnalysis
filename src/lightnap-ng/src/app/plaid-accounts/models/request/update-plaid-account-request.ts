
export interface UpdatePlaidAccountRequest {
	// TODO: Update these fields to match the server's UpdatePlaidAccountDto.
	plaidConnectionId: number;
	accountId: string;
	name: string;
	type: string;
	subtype: string;
	balance?: number;
	lastUpdated: Date;
}