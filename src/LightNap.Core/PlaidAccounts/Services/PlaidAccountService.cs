
using LightNap.Core.Api;
using LightNap.Core.Data;
using LightNap.Core.Data.Entities;
using LightNap.Core.Extensions;
using LightNap.Core.PlaidAccounts.Interfaces;
using LightNap.Core.PlaidAccounts.Dto.Request;
using LightNap.Core.PlaidAccounts.Dto.Response;
using Microsoft.EntityFrameworkCore;

namespace LightNap.Core.PlaidAccounts.Services
{
    public class PlaidAccountService(ApplicationDbContext db) : IPlaidAccountService
    {
        public async Task<PlaidAccountDto?> GetPlaidAccountAsync(int id)
        {
            var item = await db.PlaidAccounts.FindAsync(id);
            return item?.ToDto();
        }

        public async Task<PagedResponseDto<PlaidAccountDto>> SearchPlaidAccountsAsync(SearchPlaidAccountsDto dto)
        {
            var query = db.PlaidAccounts.AsQueryable();

            // TODO: Update filters and sorting

            if (dto.PlaidConnectionId is not null)
            {
                query = query.Where(item => item.PlaidConnectionId == dto.PlaidConnectionId);
            }

            if (dto.AccountId is not null)
            {
                query = query.Where(item => item.AccountId == dto.AccountId);
            }

            if (dto.Name is not null)
            {
                query = query.Where(item => item.Name == dto.Name);
            }

            if (dto.Type is not null)
            {
                query = query.Where(item => item.Type == dto.Type);
            }

            if (dto.Subtype is not null)
            {
                query = query.Where(item => item.Subtype == dto.Subtype);
            }

            if (dto.Balance is not null)
            {
                query = query.Where(item => item.Balance == dto.Balance);
            }

            if (dto.LastUpdated is not null)
            {
                query = query.Where(item => item.LastUpdated == dto.LastUpdated);
            }

            query = query.OrderBy(item => item.Id);

            int totalCount = await query.CountAsync();

            if (dto.PageNumber > 1)
            {
                query = query.Skip((dto.PageNumber - 1) * dto.PageSize);
            }

            var items = await query.Take(dto.PageSize).Select(item => item.ToDto()).ToListAsync();

            return new PagedResponseDto<PlaidAccountDto>(items, dto.PageNumber, dto.PageSize, totalCount);
        }

        public async Task<PlaidAccountDto> CreatePlaidAccountAsync(CreatePlaidAccountDto dto)
        {
            PlaidAccount item = dto.ToCreate();
            db.PlaidAccounts.Add(item);
            await db.SaveChangesAsync();
            return item.ToDto();
        }

        public async Task<PlaidAccountDto> UpdatePlaidAccountAsync(int id, UpdatePlaidAccountDto dto)
        {
            var item = await db.PlaidAccounts.FindAsync(id) ?? throw new UserFriendlyApiException("The specified PlaidAccount was not found.");
            item.UpdateFromDto(dto);
            await db.SaveChangesAsync();
            return item.ToDto();
        }

        public async Task DeletePlaidAccountAsync(int id)
        {
            var item = await db.PlaidAccounts.FindAsync(id) ?? throw new UserFriendlyApiException("The specified PlaidAccount was not found.");
            db.PlaidAccounts.Remove(item);
            await db.SaveChangesAsync();
        }
    }
}