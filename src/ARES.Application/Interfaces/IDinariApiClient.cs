namespace ARES.Application.Interfaces;

public interface IDinariApiClient
{
    Task<List<StockDto>> GetStocksAsync();
    Task<StockDto?> GetStockByIdAsync(string stockId);
}

public class StockDto
{
    public string Id { get; set; } = string.Empty;
    public string Symbol { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public decimal CurrentPrice { get; set; }
}
