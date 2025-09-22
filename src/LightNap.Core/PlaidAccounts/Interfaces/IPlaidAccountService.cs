
using LightNap.Core.Api;
using LightNap.Core.PlaidAccounts.Dto.Request;
using LightNap.Core.PlaidAccounts.Dto.Response;

namespace LightNap.Core.PlaidAccounts.Interfaces
{
    public interface IPlaidAccountService
    {
        Task<PlaidAccountDto?> GetPlaidAccountAsync(int id);
        Task<PagedResponseDto<PlaidAccountDto>> SearchPlaidAccountsAsync(SearchPlaidAccountsDto dto);
        Task<PlaidAccountDto> CreatePlaidAccountAsync(CreatePlaidAccountDto dto);
        Task<PlaidAccountDto> UpdatePlaidAccountAsync(int id, UpdatePlaidAccountDto dto);
        Task DeletePlaidAccountAsync(int id);
    }
}
