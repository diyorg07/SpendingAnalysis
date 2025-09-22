
using LightNap.Core.Api;
using LightNap.Core.PlaidConnections.Dto.Request;
using LightNap.Core.PlaidConnections.Dto.Response;

namespace LightNap.Core.PlaidConnections.Interfaces
{
    public interface IPlaidConnectionService
    {
        Task<PlaidConnectionDto?> GetPlaidConnectionAsync(int id);
        Task<PagedResponseDto<PlaidConnectionDto>> SearchPlaidConnectionsAsync(SearchPlaidConnectionsDto dto);
        Task<PlaidConnectionDto> CreatePlaidConnectionAsync(CreatePlaidConnectionDto dto);
        Task<PlaidConnectionDto> UpdatePlaidConnectionAsync(int id, UpdatePlaidConnectionDto dto);
        Task DeletePlaidConnectionAsync(int id);
    }
}
