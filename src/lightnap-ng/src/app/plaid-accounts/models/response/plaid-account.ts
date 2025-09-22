
export interface PlaidAccount {
	// TODO: Update these fields to match the server's PlaidAccountDto.
	id: number;
	plaidConnectionId: number;
	accountId: string;
	name: string;
	type: string;
	subtype: string;
	balance?: number;
	lastUpdated: Date;
}
