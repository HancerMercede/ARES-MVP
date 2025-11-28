using ARES.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace ARES.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StocksController : ControllerBase
{
    private readonly IDinariApiClient _dinariClient;

    public StocksController(IDinariApiClient dinariClient)
    {
        _dinariClient = dinariClient;
    }

    [HttpGet]
    public async Task<IActionResult> GetStocks()
    {
        var stocks = await _dinariClient.GetStocksAsync();
        return Ok(stocks);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetStock(string id)
    {
        var stock = await _dinariClient.GetStockByIdAsync(id);
        
        if (stock == null)
            return NotFound();
            
        return Ok(stock);
    }

    [HttpGet("test")]
    public async Task<IActionResult> TestConnection()
    {
        try
        {
            var stocks = await _dinariClient.GetStocksAsync();
            return Ok(new { success = true, count = stocks.Count, message = "Connected to Dinari!" });
        }
        catch (Exception ex)
        {
            return Ok(new { success = false, error = ex.Message });
        }
    }
}
