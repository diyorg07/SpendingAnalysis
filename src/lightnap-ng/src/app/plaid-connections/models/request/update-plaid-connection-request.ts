
export interface UpdatePlaidConnectionRequest {
	// TODO: Update these fields to match the server's UpdatePlaidConnectionDto.
	userId: string;
	accessToken: string;
	itemId: string;
	createdDate: Date;
	lastSyncDate: Date;
	isActive: boolean;
}