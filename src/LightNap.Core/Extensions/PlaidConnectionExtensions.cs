
using LightNap.Core.Data.Entities;
using LightNap.Core.PlaidConnections.Dto.Request;
using LightNap.Core.PlaidConnections.Dto.Response;

namespace LightNap.Core.Extensions
{
    public static class PlaidConnectionExtensions
    {
        public static PlaidConnection ToCreate(this CreatePlaidConnectionDto dto)
        {
            // TODO: Update these fields to match the DTO.
            var item = new PlaidConnection()
            {
                UserId = dto.UserId,
                AccessToken = dto.AccessToken,
                ItemId = dto.ItemId,
                CreatedDate = dto.CreatedDate,
                LastSyncDate = dto.LastSyncDate,
                IsActive = dto.IsActive,
            };  
            return item;
        }

        public static PlaidConnectionDto ToDto(this PlaidConnection item)
        {
            // TODO: Update these fields to match the DTO.
            var dto = new PlaidConnectionDto()
            {
                Id = item.Id,
                UserId = item.UserId,
                AccessToken = item.AccessToken,
                ItemId = item.ItemId,
                CreatedDate = item.CreatedDate,
                LastSyncDate = item.LastSyncDate,
                IsActive = item.IsActive,
            };
            return dto;
        }

        public static void UpdateFromDto(this PlaidConnection item, UpdatePlaidConnectionDto dto)
        {
            // TODO: Update these fields to match the DTO.
            item.UserId = dto.UserId;
            item.AccessToken = dto.AccessToken;
            item.ItemId = dto.ItemId;
            item.CreatedDate = dto.CreatedDate;
            item.LastSyncDate = dto.LastSyncDate;
            item.IsActive = dto.IsActive;
        }
    }
}