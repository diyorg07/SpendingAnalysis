using System.ComponentModel.DataAnnotations;

namespace LightNap.Core.Data.Entities
{
    /// <summary>
    /// Represents a Plaid account.
    /// </summary>
    public class PlaidAccount
    {
        public int Id { get; set; }
        
        [Required]
        public int PlaidConnectionId { get; set; }
        public PlaidConnection? PlaidConnection { get; set; }
        
        [Required]
        public string AccountId { get; set; } = string.Empty;
        
        [Required]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        public string Type { get; set; } = string.Empty;
        
        [Required]
        public string Subtype { get; set; } = string.Empty;
        
        public decimal? Balance { get; set; }
        public DateTime LastUpdated { get; set; } = DateTime.UtcNow;
    }
}
