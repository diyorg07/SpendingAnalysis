
using LightNap.Core.Api;
using LightNap.Core.PlaidConnections.Interfaces;
using LightNap.Core.PlaidConnections.Dto.Request;
using LightNap.Core.PlaidConnections.Dto.Response;
using Microsoft.AspNetCore.Mvc;

namespace LightNap.WebApi.Controllers
{
    // TODO: Update authorization for methods via the Authorize attribute at the controller or method level.
    // Also register this controller's dependencies in the AddApplicationServices method of Extensions/ApplicationServiceExtensions.cs:
    //
    // services.AddScoped<IPlaidConnectionService, PlaidConnectionService>();
    //
    [ApiController]
    [Route("api/[controller]")]
    public class PlaidConnectionsController(IPlaidConnectionService plaidConnectionsService) : ControllerBase
    {
        [HttpGet("{id}")]
        [ProducesResponseType(typeof(ApiResponseDto<PlaidConnectionDto>), 200)]
        public async Task<ApiResponseDto<PlaidConnectionDto>> GetPlaidConnection(int id)
        {
            return new ApiResponseDto<PlaidConnectionDto>(await plaidConnectionsService.GetPlaidConnectionAsync(id));
        }

        [HttpPost("search")]
        [ProducesResponseType(typeof(ApiResponseDto<PagedResponseDto<PlaidConnectionDto>>), 200)]
        public async Task<ApiResponseDto<PagedResponseDto<PlaidConnectionDto>>> SearchPlaidConnections([FromBody] SearchPlaidConnectionsDto dto)
        {
            return new ApiResponseDto<PagedResponseDto<PlaidConnectionDto>>(await plaidConnectionsService.SearchPlaidConnectionsAsync(dto));
        }

        [HttpPost]
        [ProducesResponseType(typeof(ApiResponseDto<PlaidConnectionDto>), 201)]
        public async Task<ApiResponseDto<PlaidConnectionDto>> CreatePlaidConnection([FromBody] CreatePlaidConnectionDto dto)
        {
            return new ApiResponseDto<PlaidConnectionDto>(await plaidConnectionsService.CreatePlaidConnectionAsync(dto));
        }

        [HttpPut("{id}")]
        [ProducesResponseType(typeof(ApiResponseDto<PlaidConnectionDto>), 200)]
        public async Task<ApiResponseDto<PlaidConnectionDto>> UpdatePlaidConnection(int id, [FromBody] UpdatePlaidConnectionDto dto)
        {
            return new ApiResponseDto<PlaidConnectionDto>(await plaidConnectionsService.UpdatePlaidConnectionAsync(id, dto));
        }

        [HttpDelete("{id}")]
        [ProducesResponseType(typeof(ApiResponseDto<bool>), 200)]
        public async Task<ApiResponseDto<bool>> DeletePlaidConnection(int id)
        {
            await plaidConnectionsService.DeletePlaidConnectionAsync(id);
            return new ApiResponseDto<bool>(true);
        }
    }
}
