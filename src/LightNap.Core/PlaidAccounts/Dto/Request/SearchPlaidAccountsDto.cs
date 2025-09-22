
using LightNap.Core.Api;
using System;

namespace LightNap.Core.PlaidAccounts.Dto.Request
{
    public class SearchPlaidAccountsDto : PagedRequestDtoBase
    {
        // TODO: Update to reflect which fields to include for searches.
        public int? PlaidConnectionId { get; set; }
        public string? AccountId { get; set; }
        public string? Name { get; set; }
        public string? Type { get; set; }
        public string? Subtype { get; set; }
        public decimal? Balance { get; set; }
        public DateTime? LastUpdated { get; set; }

    }
}