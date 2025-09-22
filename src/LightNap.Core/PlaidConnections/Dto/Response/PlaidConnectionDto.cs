
using System;

namespace LightNap.Core.PlaidConnections.Dto.Response
{
    public class PlaidConnectionDto
    {
        // TODO: Finalize which fields to include when returning this item.
		public int Id { get; set; }
        public string UserId { get; set; }
        public string AccessToken { get; set; }
        public string ItemId { get; set; }
        public DateTime CreatedDate { get; set; }
        public DateTime LastSyncDate { get; set; }
        public bool IsActive { get; set; }
    }
}
