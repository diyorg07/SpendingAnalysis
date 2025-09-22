
export interface CreatePlaidAccountRequest {
	// TODO: Update these fields to match the server's CreatePlaidAccountDto.
	plaidConnectionId: number;
	accountId: string;
	name: string;
	type: string;
	subtype: string;
	balance?: number;
	lastUpdated: Date;
}
