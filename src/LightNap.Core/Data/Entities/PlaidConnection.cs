using System.ComponentModel.DataAnnotations;

namespace LightNap.Core.Data.Entities
{
    /// <summary>
    /// Represents a Plaid connection for a user.
    /// </summary>
    public class PlaidConnection
    {
        public int Id { get; set; }
        
        [Required]
        public string UserId { get; set; } = string.Empty;
        public ApplicationUser? User { get; set; }
        
        [Required]
        public string AccessToken { get; set; } = string.Empty;
        
        [Required]
        public string ItemId { get; set; } = string.Empty;
        
        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
        public DateTime LastSyncDate { get; set; } = DateTime.UtcNow;
        public bool IsActive { get; set; } = true;
    }
}
