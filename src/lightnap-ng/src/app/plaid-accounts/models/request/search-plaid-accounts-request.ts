
import { PagedRequestDto } from "@core";
export interface SearchPlaidAccountsRequest extends PagedRequestDto {
	// TODO: Update these fields to match the server's SearchPlaidAccountDto.
	plaidConnectionId?: number;
	accountId?: string;
	name?: string;
	type?: string;
	subtype?: string;
	balance?: number;
	lastUpdated?: Date;
}
