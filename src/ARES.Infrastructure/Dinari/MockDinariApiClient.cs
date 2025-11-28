using ARES.Application.Interfaces;

namespace ARES.Infrastructure.Dinari;

public class MockDinariApiClient : IDinariApiClient
{
    public Task<List<StockDto>> GetStocksAsync()
    {
        var stocks = new List<StockDto>
        {
            new() { Id = "AAPL", Symbol = "AAPL", Name = "Apple Inc.", CurrentPrice = 180.50m },
            new() { Id = "GOOGL", Symbol = "GOOGL", Name = "Alphabet Inc.", CurrentPrice = 142.30m },
            new() { Id = "MSFT", Symbol = "MSFT", Name = "Microsoft Corporation", CurrentPrice = 378.90m },
            new() { Id = "TSLA", Symbol = "TSLA", Name = "Tesla Inc.", CurrentPrice = 248.75m },
            new() { Id = "AMZN", Symbol = "AMZN", Name = "Amazon.com Inc.", CurrentPrice = 155.20m },
            new() { Id = "NVDA", Symbol = "NVDA", Name = "NVIDIA Corporation", CurrentPrice = 495.80m },
            new() { Id = "META", Symbol = "META", Name = "Meta Platforms Inc.", CurrentPrice = 325.40m },
            new() { Id = "NFLX", Symbol = "NFLX", Name = "Netflix Inc.", CurrentPrice = 445.60m }
        };

        return Task.FromResult(stocks);
    }

    public Task<StockDto?> GetStockByIdAsync(string stockId)
    {
        var stocks = GetStocksAsync().Result;
        var stock = stocks.FirstOrDefault(s => 
            s.Id.Equals(stockId, StringComparison.OrdinalIgnoreCase) || 
            s.Symbol.Equals(stockId, StringComparison.OrdinalIgnoreCase));
        
        return Task.FromResult(stock);
    }
}
