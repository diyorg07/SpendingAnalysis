
using LightNap.Core.Api;
using System;

namespace LightNap.Core.PlaidConnections.Dto.Request
{
    public class SearchPlaidConnectionsDto : PagedRequestDtoBase
    {
        // TODO: Update to reflect which fields to include for searches.
        public string? UserId { get; set; }
        public string? AccessToken { get; set; }
        public string? ItemId { get; set; }
        public DateTime? CreatedDate { get; set; }
        public DateTime? LastSyncDate { get; set; }
        public bool? IsActive { get; set; }

    }
}