
export interface CreatePlaidConnectionRequest {
	// TODO: Update these fields to match the server's CreatePlaidConnectionDto.
	userId: string;
	accessToken: string;
	itemId: string;
	createdDate: Date;
	lastSyncDate: Date;
	isActive: boolean;
}
