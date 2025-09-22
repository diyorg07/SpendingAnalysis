
import { PagedRequestDto } from "@core";
export interface SearchPlaidConnectionsRequest extends PagedRequestDto {
	// TODO: Update these fields to match the server's SearchPlaidConnectionDto.
	userId?: string;
	accessToken?: string;
	itemId?: string;
	createdDate?: Date;
	lastSyncDate?: Date;
	isActive?: boolean;
}
