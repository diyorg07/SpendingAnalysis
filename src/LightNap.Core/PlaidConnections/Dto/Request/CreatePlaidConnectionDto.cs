
using System;

namespace LightNap.Core.PlaidConnections.Dto.Request
{
    public class CreatePlaidConnectionDto
    {
        // TODO: Update which fields to include when creating this item.
        public string UserId { get; set; }
        public string AccessToken { get; set; }
        public string ItemId { get; set; }
        public DateTime CreatedDate { get; set; }
        public DateTime LastSyncDate { get; set; }
        public bool IsActive { get; set; }
    }
}