
using LightNap.Core.Api;
using LightNap.Core.PlaidAccounts.Interfaces;
using LightNap.Core.PlaidAccounts.Dto.Request;
using LightNap.Core.PlaidAccounts.Dto.Response;
using Microsoft.AspNetCore.Mvc;

namespace LightNap.WebApi.Controllers
{
    // TODO: Update authorization for methods via the Authorize attribute at the controller or method level.
    // Also register this controller's dependencies in the AddApplicationServices method of Extensions/ApplicationServiceExtensions.cs:
    //
    // services.AddScoped<IPlaidAccountService, PlaidAccountService>();
    //
    [ApiController]
    [Route("api/[controller]")]
    public class PlaidAccountsController(IPlaidAccountService plaidAccountsService) : ControllerBase
    {
        [HttpGet("{id}")]
        [ProducesResponseType(typeof(ApiResponseDto<PlaidAccountDto>), 200)]
        public async Task<ApiResponseDto<PlaidAccountDto>> GetPlaidAccount(int id)
        {
            return new ApiResponseDto<PlaidAccountDto>(await plaidAccountsService.GetPlaidAccountAsync(id));
        }

        [HttpPost("search")]
        [ProducesResponseType(typeof(ApiResponseDto<PagedResponseDto<PlaidAccountDto>>), 200)]
        public async Task<ApiResponseDto<PagedResponseDto<PlaidAccountDto>>> SearchPlaidAccounts([FromBody] SearchPlaidAccountsDto dto)
        {
            return new ApiResponseDto<PagedResponseDto<PlaidAccountDto>>(await plaidAccountsService.SearchPlaidAccountsAsync(dto));
        }

        [HttpPost]
        [ProducesResponseType(typeof(ApiResponseDto<PlaidAccountDto>), 201)]
        public async Task<ApiResponseDto<PlaidAccountDto>> CreatePlaidAccount([FromBody] CreatePlaidAccountDto dto)
        {
            return new ApiResponseDto<PlaidAccountDto>(await plaidAccountsService.CreatePlaidAccountAsync(dto));
        }

        [HttpPut("{id}")]
        [ProducesResponseType(typeof(ApiResponseDto<PlaidAccountDto>), 200)]
        public async Task<ApiResponseDto<PlaidAccountDto>> UpdatePlaidAccount(int id, [FromBody] UpdatePlaidAccountDto dto)
        {
            return new ApiResponseDto<PlaidAccountDto>(await plaidAccountsService.UpdatePlaidAccountAsync(id, dto));
        }

        [HttpDelete("{id}")]
        [ProducesResponseType(typeof(ApiResponseDto<bool>), 200)]
        public async Task<ApiResponseDto<bool>> DeletePlaidAccount(int id)
        {
            await plaidAccountsService.DeletePlaidAccountAsync(id);
            return new ApiResponseDto<bool>(true);
        }
    }
}
