
using LightNap.Core.Data.Entities;
using LightNap.Core.PlaidAccounts.Dto.Request;
using LightNap.Core.PlaidAccounts.Dto.Response;

namespace LightNap.Core.Extensions
{
    public static class PlaidAccountExtensions
    {
        public static PlaidAccount ToCreate(this CreatePlaidAccountDto dto)
        {
            // TODO: Update these fields to match the DTO.
            var item = new PlaidAccount()
            {
                PlaidConnectionId = dto.PlaidConnectionId,
                AccountId = dto.AccountId,
                Name = dto.Name,
                Type = dto.Type,
                Subtype = dto.Subtype,
                Balance = dto.Balance,
                LastUpdated = dto.LastUpdated,
            };  
            return item;
        }

        public static PlaidAccountDto ToDto(this PlaidAccount item)
        {
            // TODO: Update these fields to match the DTO.
            var dto = new PlaidAccountDto()
            {
                Id = item.Id,
                PlaidConnectionId = item.PlaidConnectionId,
                AccountId = item.AccountId,
                Name = item.Name,
                Type = item.Type,
                Subtype = item.Subtype,
                Balance = item.Balance,
                LastUpdated = item.LastUpdated,
            };
            return dto;
        }

        public static void UpdateFromDto(this PlaidAccount item, UpdatePlaidAccountDto dto)
        {
            // TODO: Update these fields to match the DTO.
            item.PlaidConnectionId = dto.PlaidConnectionId;
            item.AccountId = dto.AccountId;
            item.Name = dto.Name;
            item.Type = dto.Type;
            item.Subtype = dto.Subtype;
            item.Balance = dto.Balance;
            item.LastUpdated = dto.LastUpdated;
        }
    }
}