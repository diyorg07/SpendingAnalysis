
using LightNap.Core.Api;
using LightNap.Core.Data;
using LightNap.Core.Data.Entities;
using LightNap.Core.Extensions;
using LightNap.Core.PlaidConnections.Interfaces;
using LightNap.Core.PlaidConnections.Dto.Request;
using LightNap.Core.PlaidConnections.Dto.Response;
using Microsoft.EntityFrameworkCore;

namespace LightNap.Core.PlaidConnections.Services
{
    public class PlaidConnectionService(ApplicationDbContext db) : IPlaidConnectionService
    {
        public async Task<PlaidConnectionDto?> GetPlaidConnectionAsync(int id)
        {
            var item = await db.PlaidConnections.FindAsync(id);
            return item?.ToDto();
        }

        public async Task<PagedResponseDto<PlaidConnectionDto>> SearchPlaidConnectionsAsync(SearchPlaidConnectionsDto dto)
        {
            var query = db.PlaidConnections.AsQueryable();

            // TODO: Update filters and sorting

            if (dto.UserId is not null)
            {
                query = query.Where(item => item.UserId == dto.UserId);
            }

            if (dto.AccessToken is not null)
            {
                query = query.Where(item => item.AccessToken == dto.AccessToken);
            }

            if (dto.ItemId is not null)
            {
                query = query.Where(item => item.ItemId == dto.ItemId);
            }

            if (dto.CreatedDate is not null)
            {
                query = query.Where(item => item.CreatedDate == dto.CreatedDate);
            }

            if (dto.LastSyncDate is not null)
            {
                query = query.Where(item => item.LastSyncDate == dto.LastSyncDate);
            }

            if (dto.IsActive is not null)
            {
                query = query.Where(item => item.IsActive == dto.IsActive);
            }

            query = query.OrderBy(item => item.Id);

            int totalCount = await query.CountAsync();

            if (dto.PageNumber > 1)
            {
                query = query.Skip((dto.PageNumber - 1) * dto.PageSize);
            }

            var items = await query.Take(dto.PageSize).Select(item => item.ToDto()).ToListAsync();

            return new PagedResponseDto<PlaidConnectionDto>(items, dto.PageNumber, dto.PageSize, totalCount);
        }

        public async Task<PlaidConnectionDto> CreatePlaidConnectionAsync(CreatePlaidConnectionDto dto)
        {
            PlaidConnection item = dto.ToCreate();
            db.PlaidConnections.Add(item);
            await db.SaveChangesAsync();
            return item.ToDto();
        }

        public async Task<PlaidConnectionDto> UpdatePlaidConnectionAsync(int id, UpdatePlaidConnectionDto dto)
        {
            var item = await db.PlaidConnections.FindAsync(id) ?? throw new UserFriendlyApiException("The specified PlaidConnection was not found.");
            item.UpdateFromDto(dto);
            await db.SaveChangesAsync();
            return item.ToDto();
        }

        public async Task DeletePlaidConnectionAsync(int id)
        {
            var item = await db.PlaidConnections.FindAsync(id) ?? throw new UserFriendlyApiException("The specified PlaidConnection was not found.");
            db.PlaidConnections.Remove(item);
            await db.SaveChangesAsync();
        }
    }
}