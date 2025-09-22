
using System;

namespace LightNap.Core.PlaidAccounts.Dto.Response
{
    public class PlaidAccountDto
    {
        // TODO: Finalize which fields to include when returning this item.
		public int Id { get; set; }
        public int PlaidConnectionId { get; set; }
        public string AccountId { get; set; }
        public string Name { get; set; }
        public string Type { get; set; }
        public string Subtype { get; set; }
        public decimal? Balance { get; set; }
        public DateTime LastUpdated { get; set; }
    }
}
