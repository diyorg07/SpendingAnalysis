
export interface PlaidConnection {
	// TODO: Update these fields to match the server's PlaidConnectionDto.
	id: number;
	userId: string;
	accessToken: string;
	itemId: string;
	createdDate: Date;
	lastSyncDate: Date;
	isActive: boolean;
}
